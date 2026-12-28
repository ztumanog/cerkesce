#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Hybrid PDF-to-TXT pipeline for all Circassian (Adyghe/Kabardian/NWC) PDFs.

Features:
- SHA-256 content deduplication across all configured source roots.
- Page-level hybrid routing:
  1. CP1251 mojibake repair (e.g., Latin-1-encoded Windows-1251 Kabardian texts)
  2. Clean native Unicode text (including IPA, Palochka, Cyrillic, Turkish, PUA bullet cleanup)
  3. Blank page detection
  4. Tesseract 5 OCR (220 DPI grayscale, OMP_THREAD_LIMIT=1, smart lang selection)
- Two-phase execution (--phase fast / ocr / all), --dry-run, and --pilot.
- Page-level parallel OCR across ProcessPoolExecutor workers with resumable _page_cache.
- Atomic .txt writes + live _manifest.json / _manifest.csv / _progress.json.
"""

from __future__ import annotations

import argparse
import csv
import hashlib
import io
import json
import os
import re
import shutil
import sys
import time
from concurrent.futures import ProcessPoolExecutor, as_completed
from pathlib import Path
from typing import Any

# Configure UTF-8 stdout/stderr on Windows
try:
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    sys.stderr.reconfigure(encoding="utf-8", errors="replace")
except Exception:
    pass

# Set OMP_THREAD_LIMIT early before importing heavy libs
os.environ.setdefault("OMP_THREAD_LIMIT", "1")

import pymupdf
from PIL import Image
import pytesseract

pymupdf.TOOLS.mupdf_display_errors(False)

TESSERACT_CMD = r"D:\Program Files\Tesseract-OCR\tesseract.exe"
pytesseract.pytesseract.tesseract_cmd = TESSERACT_CMD

# Output root
OUT_ROOT = Path(r"D:\Belgeler\Adıgece\_ocr_txt")
MANIFEST_JSON = OUT_ROOT / "_manifest.json"
MANIFEST_CSV = OUT_ROOT / "_manifest.csv"
PROGRESS_JSON = OUT_ROOT / "_progress.json"
PAGE_CACHE_DIR = OUT_ROOT / "_page_cache"
SCAN_CACHE_JSON = OUT_ROOT / "_scan_cache.json"

# Source roots
ADIGECE_ROOT = Path(r"D:\Belgeler\Adıgece")
SHAGIROV_II_ROOT = Path(r"D:\Users\ztuman\Downloads\Shagirov II tom")
SOZLUK_ROOT = Path(r"D:\Users\ztuman\Downloads\sozluk")
DOWNLOADS_ROOT = Path(r"D:\Users\ztuman\Downloads")
WORKSPACE_PDFS = [
    Path(r"D:\projeler\Cerkesce\_wiktionary\sukunov_1998.pdf"),
]

ADIGECE_EXCLUDES = {
    "isco-08 en vol 1.pdf",
}

SOZLUK_EXCLUDES = {
    "m365_copilot_eula_terms_19nov2025.pdf",
    "how to give effective feedback to your students, second edition.pdf",
    "vdoc.pub_typescript-javascript-development-guide.pdf",
    "evren-claude.pdf",
    "h5p-1797669244.pdf",
    "geminikodsohbeti.pdf",
    "monicaözet.pdf",
}

DOWNLOADS_ALLOWLIST = [
    "09.pdf",
    "1. 27.08.11г. Изучаем адыгейский язык М.А.Гунчокова, Л.П. Терчукова.pdf",
    "116-310-1-SM.pdf",
    "1992-5_157-161.pdf",
    "2007-6_134-138.pdf",
    "576-1419-1-PB.pdf",
    "A Grammar of the Kabardian Language.pdf",
    "A_Grammar_of_East_Circassian_Kabardian.pdf",
    "Alim Ch'ischoqwe, 6.pdf",
    "Circassian Lexicography.pdf",
    "Circassian Proverbs and Sayings.pdf",
    "Encyclopedia_of_the_Circassian_Mythology.pdf",
    "kabardino_cherkesskiy_yazyk.pdf",
    "On_root_and_subordinate_clause_structure.pdf",
    "On_some_features_of_expressing_cause-and-consequen.pdf",
    "phil20250431 (1).pdf",
    "shagirov_a_etimologichesky_slovar_adygskikh_cherkesskikh_jazykov_P-I.pdf",
    "solo_icin_uygun_fiiller.pdf",
    "UofCPress_GrammarKabardian_1992.pdf",
]

# Regexes for page quality / encoding classification
PUA_BULLET_RE = re.compile(r"[\uf000-\uf0ff]")
CTRL_STRIP_RE = re.compile(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]")
BAD_CHAR_RE = re.compile(r"[\ufffd\x00-\x08\x0b\x0c\x0e-\x1f]")
CYRILLIC_RE = re.compile(r"[\u0400-\u052f]")
MOJIBAKE_RE = re.compile(
    r"[ÀÁÃÄÅÆÈÉÊËÌÍÏÐÑÒÓÔÕØÙÚÛÝÞßàáãäåæèéêëìíïðñòóôõøùúûýþÿ]"
)
GOOD_CHAR_RE = re.compile(
    r"["
    r"A-Za-z0-9\s"
    r"ÇĞİÖŞÜçğıöşüÂÎÛâîû"
    r"\u00c0-\u024f"          # Latin Extended (accented letters, etc.)
    r"\u0250-\u036f"          # IPA extensions, spacing modifier letters, combining diacritics
    r"\u0400-\u052f"          # Cyrillic + extensions (incl. Ӏ U+04C0, ӏ U+04CF, І, ї, Ё, etc.)
    r"\u1d00-\u1dbf"          # Phonetic extensions
    r"\u2000-\u206f"          # General punctuation (dashes, quotes, ellipsis, etc.)
    r"\u2070-\u209f"          # Superscripts/subscripts
    r"\u2190-\u21ff"          # Arrows
    r"\u2200-\u22ff"          # Math operators
    r"\u25a0-\u25ff"          # Geometric shapes (bullets)
    r".,;:!?\-+*/=<>()\[\]{}\"'«»„“”‘’•§°№—–_|\\~^#@$%&€£¥©®™`…"
    r"]"
)

# Language detection keywords
TUR_KEYWORDS = (
    "turk", "türk", "tırk", "huvaj", "hayri", "domanic",
    "öğretim", "ogretim", "sınıf", "sinif", "meb", "ders",
    "adige_kakigatseher", "çerkes", "cerkes", "kabardey",
    "sozluk_adigece", "şablon", "sablon", "düzce", "adigebze",
    "tırkubze", "sozlug", "sözlük", "uygulamalı",
)
RUS_KEYWORDS = (
    "kumakhov", "shagirov", "gishev", "urusov", "taov", "rogava",
    "кумахов", "грамматика", "кчя", "словар", "адыг", "кабардин",
    "bibliogr", "slovar", "ykaz", "semykaz", "doplit", "dopsokr",
    "sokr", "titul", "vved", "zakl", "summary_мороз", "morfemika",
    "sklonenie", "zaimstvovannaia", "sravnitelnyi", "adygsk",
    "sukunov", "abazov", "kardanov", "kerasheva", "dopolnitelnye",
    "изучаем", "литератур", "морфем", "фонетик", "лексик",
    "vdoc.pub_-",
)
ENG_KEYWORDS = (
    "grammar", "circassian", "kabardian", "kuipers", "colarusso",
    "hewitt", "caucasian", "ubykh", "abaza", "reader", "phonology",
    "proverbs", "lexicography", "mythology", "arkadiev", "clause",
    "transitivity", "complementation", "antipassive", "applicative",
    "borrowing", "grammaticalization", "describing", "syllabic",
    "addendum", "errata", "af2019", "encyclopedia",
)
GL_CHAPTER_RE = re.compile(r"^gl[1-9]\.pdf$", re.IGNORECASE)


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with open(path, "rb") as f:
        while True:
            chunk = f.read(1024 * 1024)
            if not chunk:
                break
            h.update(chunk)
    return h.hexdigest()


def safe_out_path(base_dir: Path, rel_path: Path, sha256_hex: str) -> Path:
    """Build output .txt path while avoiding Windows >240 char path issues."""
    candidate = base_dir / rel_path.with_suffix(".txt")
    if len(str(candidate)) <= 240:
        return candidate

    sha8 = sha256_hex[:8]
    # Keep base_dir + short parent parts + truncated filename + _sha8.txt
    stem = rel_path.stem
    parts = list(rel_path.parent.parts)
    # First try shortening just the filename stem
    avail_for_stem = 240 - len(str(base_dir / rel_path.parent)) - len(f"_{sha8}.txt") - 2
    if avail_for_stem >= 16:
        short_name = f"{stem[:avail_for_stem].rstrip(' ._')}_{sha8}.txt"
        return base_dir / rel_path.parent / short_name

    # If directories themselves are too deep, shorten each directory component
    short_parts = [p[:24].rstrip(" ._") for p in parts]
    short_parent = Path(*short_parts) if short_parts else Path(".")
    avail_for_stem = max(12, 240 - len(str(base_dir / short_parent)) - len(f"_{sha8}.txt") - 2)
    short_name = f"{stem[:avail_for_stem].rstrip(' ._')}_{sha8}.txt"
    cand2 = base_dir / short_parent / short_name
    if len(str(cand2)) <= 240:
        return cand2
    # Final deterministic fallback
    return base_dir / f"_longpath_{sha8}.txt"


def atomic_write_text(path: Path, content: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_name(path.name + ".tmp")
    with open(tmp, "w", encoding="utf-8", newline="\n") as f:
        f.write(content)
    os.replace(tmp, path)


def choose_ocr_lang(pdf_path: Path) -> str:
    """Select optimal Tesseract language combo from filename + close parent context."""
    name_l = pdf_path.name.lower()
    # Close context: skip generic root folder names ('circassian', 'adıgece', 'kitaplar', etc.)
    skip_parents = {"d:\\", "belgeler", "adıgece", "adigece", "circassian", "resources", "downloads", "users", "ztuman"}
    parent_parts = [
        p.lower() for p in pdf_path.parts[:-1]
        if p.lower() not in skip_parents
    ][-2:]
    ctx = " ".join(parent_parts + [name_l])

    if GL_CHAPTER_RE.match(name_l):
        return "rus"

    # Turkish / MEB / bilingual TR sources
    for kw in TUR_KEYWORDS:
        if kw in ctx:
            return "rus+tur"

    # Classic Russian/Cyrillic linguistic books & dictionaries
    for kw in RUS_KEYWORDS:
        if kw in ctx:
            return "rus"

    # English linguistic papers/books
    for kw in ENG_KEYWORDS:
        if kw in ctx:
            return "eng+rus"

    # If filename contains Cyrillic letters, prefer Russian
    if CYRILLIC_RE.search(name_l):
        return "rus"

    return "rus+tur"


def clean_raw_text(raw: str) -> str:
    if not raw:
        return ""
    s = PUA_BULLET_RE.sub("• ", raw)
    # Remove non-printable control chars except \n, \r, \t
    s = CTRL_STRIP_RE.sub("", s)
    return s.strip()


def classify_and_extract_page(page: pymupdf.Page) -> tuple[str, str]:
    """
    Classify a single PDF page.
    Returns (method, text) where method in {'cp1251', 'native', 'blank', 'ocr'}.
    """
    try:
        raw = page.get_text("text") or ""
    except Exception:
        return "ocr", ""

    # Count raw bad chars before stripping controls so broken control-encoded fonts trigger OCR
    raw_bad_count = len(BAD_CHAR_RE.findall(raw))
    cleaned = clean_raw_text(raw)
    n = len(cleaned)

    if n >= 40:
        # Case A: CP1251 mojibake repair (check BEFORE native)
        cyr_ratio = len(CYRILLIC_RE.findall(cleaned)) / n
        moji_ratio = len(MOJIBAKE_RE.findall(cleaned)) / n
        if cyr_ratio < 0.05 and moji_ratio > 0.04:
            try:
                decoded = cleaned.encode("latin1", errors="ignore").decode("cp1251", errors="replace")
                if len(decoded) >= 30:
                    dec_cyr_ratio = len(CYRILLIC_RE.findall(decoded)) / len(decoded)
                    if dec_cyr_ratio >= 0.30:
                        return "cp1251", decoded
            except Exception:
                pass

        # Case B: Clean embedded Unicode text
        raw_len = max(1, len(raw.strip()))
        # Detect custom-font ASCII-shifted mojibake (e.g. "1-\,o S #mfnobfoY q `*y\Zo")
        junk_sym_ratio = len(re.findall(r"[`^~\\]", cleaned)) / n
        if raw_bad_count < 5 and (raw_bad_count / raw_len) < 0.05 and junk_sym_ratio < 0.03:
            good_ratio = len(GOOD_CHAR_RE.findall(cleaned)) / n
            if good_ratio >= 0.75:
                return "native", cleaned

        # Otherwise font encoding is likely broken -> OCR
        return "ocr", ""

    # Case C: Blank page detection
    if n < 10:
        try:
            has_images = len(page.get_images()) > 0
            has_drawings = len(page.get_drawings()) > 0
            if not has_images and not has_drawings:
                return "blank", ""
        except Exception:
            pass

    # Case D: Needs OCR
    return "ocr", ""


def discover_sources() -> list[dict[str, Any]]:
    """Discover all PDFs across configured sources."""
    items: list[dict[str, Any]] = []

    # 1. D:\Belgeler\Adıgece (exclude _ocr_txt)
    if ADIGECE_ROOT.exists():
        for dp, dns, fns in os.walk(ADIGECE_ROOT):
            dns[:] = [d for d in sorted(dns) if d.lower() != "_ocr_txt" and d != "__MACOSX"]
            for fn in sorted(fns):
                if fn.lower().endswith(".pdf") and fn.lower() not in ADIGECE_EXCLUDES:
                    p = Path(dp) / fn
                    rel = p.relative_to(ADIGECE_ROOT)
                    items.append({
                        "group": "Adigece",
                        "source": p,
                        "rel": rel,
                    })

    # 2. Downloads\Shagirov II tom
    if SHAGIROV_II_ROOT.exists():
        for fn in sorted(os.listdir(SHAGIROV_II_ROOT)):
            if fn.lower().endswith(".pdf"):
                p = SHAGIROV_II_ROOT / fn
                if p.is_file():
                    items.append({
                        "group": "Downloads_Shagirov_II",
                        "source": p,
                        "rel": Path(fn),
                    })

    # 3. Downloads\sozluk (filtered)
    if SOZLUK_ROOT.exists():
        for fn in sorted(os.listdir(SOZLUK_ROOT)):
            if not fn.lower().endswith(".pdf"):
                continue
            if fn.lower() in SOZLUK_EXCLUDES:
                continue
            p = SOZLUK_ROOT / fn
            if p.is_file():
                items.append({
                    "group": "Downloads_sozluk",
                    "source": p,
                    "rel": Path(fn),
                })

    # 4. Downloads root allowlist
    for fn in DOWNLOADS_ALLOWLIST:
        p = DOWNLOADS_ROOT / fn
        if p.exists() and p.is_file():
            items.append({
                "group": "Downloads_root",
                "source": p,
                "rel": Path(fn),
            })

    # 5. Workspace PDFs
    for p in WORKSPACE_PDFS:
        if p.exists() and p.is_file():
            items.append({
                "group": "Workspace",
                "source": p,
                "rel": Path(p.name),
            })

    return items


def build_inventory(sources: list[dict[str, Any]]) -> tuple[list[dict[str, Any]], list[dict[str, Any]]]:
    """
    Hash all discovered PDFs and deduplicate by SHA-256.
    Returns (unique_entries, skipped_entries).
    """
    seen_sha: dict[str, str] = {}
    unique: list[dict[str, Any]] = []
    skipped: list[dict[str, Any]] = []

    for item in sources:
        p: Path = item["source"]
        group: str = item["group"]
        rel: Path = item["rel"]
        try:
            sz = p.stat().st_size
        except Exception as e:
            skipped.append({
                "status": "error",
                "group": group,
                "source": str(p),
                "size_bytes": 0,
                "error": f"stat failed: {e}",
            })
            continue

        if sz == 0:
            skipped.append({
                "status": "skipped_empty",
                "group": group,
                "source": str(p),
                "size_bytes": 0,
                "error": "0-byte file",
            })
            continue

        try:
            sha = sha256_file(p)
        except Exception as e:
            skipped.append({
                "status": "error",
                "group": group,
                "source": str(p),
                "size_bytes": sz,
                "error": f"hash failed: {e}",
            })
            continue

        if sha in seen_sha:
            skipped.append({
                "status": "skipped_duplicate",
                "group": group,
                "source": str(p),
                "sha256": sha,
                "size_bytes": sz,
                "duplicate_of": seen_sha[sha],
            })
            continue

        seen_sha[sha] = str(p)
        out_path = safe_out_path(OUT_ROOT / group, rel, sha)
        unique.append({
            "group": group,
            "source": str(p),
            "output": str(out_path),
            "sha256": sha,
            "size_bytes": sz,
            "ocr_lang": choose_ocr_lang(p),
        })

    return unique, skipped


def scan_pdf_pages(pdf_path: str) -> dict[str, Any]:
    """Quickly classify all pages of a PDF without running OCR."""
    result: dict[str, Any] = {
        "page_count": 0,
        "native": 0,
        "cp1251": 0,
        "blank": 0,
        "ocr_pages": [],
        "err_pages": [],
        "open_error": None,
    }
    try:
        doc = pymupdf.open(pdf_path)
    except Exception as e:
        result["open_error"] = str(e)
        return result

    try:
        n = doc.page_count
        result["page_count"] = n
        for i in range(n):
            try:
                page = doc[i]
                method, _ = classify_and_extract_page(page)
                if method == "native":
                    result["native"] += 1
                elif method == "cp1251":
                    result["cp1251"] += 1
                elif method == "blank":
                    result["blank"] += 1
                else:
                    result["ocr_pages"].append(i)
            except Exception as e:
                result["err_pages"].append((i, str(e)))
    finally:
        try:
            doc.close()
        except Exception:
            pass

    return result


def extract_all_pages_for_fast_pdf(entry: dict[str, Any]) -> dict[str, Any]:
    """Extract a PDF that has zero OCR pages and write atomic .txt."""
    pdf_path = entry["source"]
    out_path = Path(entry["output"])
    sha = entry["sha256"]
    ocr_lang = entry["ocr_lang"]

    counts = {"native": 0, "cp1251": 0, "ocr": 0, "blank": 0, "err": 0}
    sections: list[str] = []

    try:
        doc = pymupdf.open(pdf_path)
    except Exception as e:
        return {
            **entry,
            "status": "error",
            "page_count": 0,
            **counts,
            "chars": 0,
            "error": f"open failed: {e}",
        }

    try:
        n = doc.page_count
        for i in range(n):
            try:
                method, text = classify_and_extract_page(doc[i])
                if method == "ocr":
                    # Should not happen in fast phase, fallback mark error/skip
                    counts["ocr"] += 1
                    sections.append(f"===== SAYFA {i + 1} [ocr_pending] =====\n")
                else:
                    counts[method] += 1
                    sections.append(f"===== SAYFA {i + 1} [{method}] =====\n{text}\n")
            except Exception as e:
                counts["err"] += 1
                sections.append(f"===== SAYFA {i + 1} [err] =====\n[ERROR: {e}]\n")
    finally:
        try:
            doc.close()
        except Exception:
            pass

    header = (
        f"# SOURCE: {pdf_path}\n"
        f"# SHA256: {sha}\n"
        f"# PAGES: {n} | NATIVE: {counts['native']} | CP1251: {counts['cp1251']} "
        f"| OCR: {counts['ocr']} | BLANK: {counts['blank']} | ERR: {counts['err']}\n"
        f"# OCR_LANG: {ocr_lang}\n\n"
    )
    full_text = header + "\n".join(sections)
    atomic_write_text(out_path, full_text)

    return {
        **entry,
        "status": "done",
        "page_count": n,
        **counts,
        "chars": len(full_text),
        "error": None,
    }


def _worker_init() -> None:
    os.environ["OMP_THREAD_LIMIT"] = "1"
    pymupdf.TOOLS.mupdf_display_errors(False)
    pytesseract.pytesseract.tesseract_cmd = TESSERACT_CMD


def _scan_pdf_task(entry: dict[str, Any]) -> tuple[str, dict[str, Any]]:
    return entry["sha256"], scan_pdf_pages(entry["source"])


def load_scan_cache() -> dict[str, dict[str, Any]]:
    if not SCAN_CACHE_JSON.exists():
        return {}
    try:
        data = json.loads(SCAN_CACHE_JSON.read_text(encoding="utf-8"))
        return data if isinstance(data, dict) else {}
    except Exception:
        return {}


def save_scan_cache(cache: dict[str, dict[str, Any]]) -> None:
    atomic_write_text(SCAN_CACHE_JSON, json.dumps(cache, ensure_ascii=False))


def _ocr_single_page_task(args: tuple[str, int, str, str]) -> tuple[str, int, str, int, str | None]:
    """
    Worker function: OCR one page of one PDF and write result to _page_cache.
    Returns (sha256, page_idx, status, chars, error).
    """
    pdf_path, page_idx, sha256_hex, ocr_lang = args
    cache_file = PAGE_CACHE_DIR / sha256_hex[:12] / f"p{page_idx + 1:05d}.txt"
    if cache_file.exists():
        try:
            txt = cache_file.read_text(encoding="utf-8")
            return sha256_hex, page_idx, "cached", len(txt), None
        except Exception:
            pass

    try:
        doc = pymupdf.open(pdf_path)
    except Exception as e:
        return sha256_hex, page_idx, "err", 0, f"open failed: {e}"

    try:
        page = doc[page_idx]
        pix = page.get_pixmap(dpi=220, colorspace=pymupdf.csGRAY)
        img = Image.open(io.BytesIO(pix.tobytes("png")))
        txt = pytesseract.image_to_string(img, lang=ocr_lang, config="--oem 1 --psm 3").strip()
        cache_file.parent.mkdir(parents=True, exist_ok=True)
        tmp = cache_file.with_name(cache_file.name + ".tmp")
        with open(tmp, "w", encoding="utf-8", newline="\n") as f:
            f.write(txt)
        os.replace(tmp, cache_file)
        return sha256_hex, page_idx, "ocr", len(txt), None
    except Exception as e:
        err_msg = str(e)
        try:
            cache_file.parent.mkdir(parents=True, exist_ok=True)
            err_file = cache_file.with_suffix(".err")
            err_file.write_text(err_msg, encoding="utf-8")
        except Exception:
            pass
        return sha256_hex, page_idx, "err", 0, err_msg
    finally:
        try:
            doc.close()
        except Exception:
            pass


def assemble_ocr_pdf(entry: dict[str, Any]) -> dict[str, Any]:
    """Assemble final .txt from native/cp1251/blank pages + cached OCR pages, then clean cache."""
    pdf_path = entry["source"]
    out_path = Path(entry["output"])
    sha = entry["sha256"]
    ocr_lang = entry["ocr_lang"]
    cache_dir = PAGE_CACHE_DIR / sha[:12]

    counts = {"native": 0, "cp1251": 0, "ocr": 0, "blank": 0, "err": 0}
    sections: list[str] = []

    try:
        doc = pymupdf.open(pdf_path)
    except Exception as e:
        return {
            **entry,
            "status": "error",
            "page_count": 0,
            **counts,
            "chars": 0,
            "error": f"open failed during assemble: {e}",
        }

    try:
        n = doc.page_count
        for i in range(n):
            try:
                method, text = classify_and_extract_page(doc[i])
                if method == "ocr":
                    cfile = cache_dir / f"p{i + 1:05d}.txt"
                    efile = cache_dir / f"p{i + 1:05d}.err"
                    if cfile.exists():
                        ocr_txt = cfile.read_text(encoding="utf-8")
                        counts["ocr"] += 1
                        sections.append(f"===== SAYFA {i + 1} [ocr] =====\n{ocr_txt}\n")
                    elif efile.exists():
                        err_txt = efile.read_text(encoding="utf-8")
                        counts["err"] += 1
                        sections.append(f"===== SAYFA {i + 1} [err] =====\n[OCR ERROR: {err_txt}]\n")
                    else:
                        counts["err"] += 1
                        sections.append(f"===== SAYFA {i + 1} [err] =====\n[OCR MISSING]\n")
                else:
                    counts[method] += 1
                    sections.append(f"===== SAYFA {i + 1} [{method}] =====\n{text}\n")
            except Exception as e:
                counts["err"] += 1
                sections.append(f"===== SAYFA {i + 1} [err] =====\n[ERROR: {e}]\n")
    finally:
        try:
            doc.close()
        except Exception:
            pass

    header = (
        f"# SOURCE: {pdf_path}\n"
        f"# SHA256: {sha}\n"
        f"# PAGES: {n} | NATIVE: {counts['native']} | CP1251: {counts['cp1251']} "
        f"| OCR: {counts['ocr']} | BLANK: {counts['blank']} | ERR: {counts['err']}\n"
        f"# OCR_LANG: {ocr_lang}\n\n"
    )
    full_text = header + "\n".join(sections)
    atomic_write_text(out_path, full_text)

    # Clean up per-PDF cache after successful atomic write
    if cache_dir.exists():
        try:
            shutil.rmtree(cache_dir)
        except Exception:
            pass

    return {
        **entry,
        "status": "done",
        "page_count": n,
        **counts,
        "chars": len(full_text),
        "error": None,
    }


def load_manifest() -> dict[str, dict[str, Any]]:
    """Load existing completed manifest records keyed by sha256."""
    if not MANIFEST_JSON.exists():
        return {}
    try:
        data = json.loads(MANIFEST_JSON.read_text(encoding="utf-8"))
        items = data.get("items", []) if isinstance(data, dict) else []
        by_sha: dict[str, dict[str, Any]] = {}
        for rec in items:
            sha = rec.get("sha256")
            if sha and rec.get("status") == "done":
                out_p = rec.get("output")
                if out_p and Path(out_p).exists():
                    by_sha[sha] = rec
        return by_sha
    except Exception:
        return {}


def save_manifest(
    done_by_sha: dict[str, dict[str, Any]],
    skipped: list[dict[str, Any]],
    errors: list[dict[str, Any]],
    extra_meta: dict[str, Any] | None = None,
) -> None:
    OUT_ROOT.mkdir(parents=True, exist_ok=True)
    all_items = sorted(done_by_sha.values(), key=lambda r: (r.get("group", ""), r.get("source", "")))
    totals = {
        "done_pdfs": len(all_items),
        "skipped_pdfs": len(skipped),
        "error_pdfs": len(errors),
        "pages_total": sum(r.get("page_count", 0) for r in all_items),
        "pages_native": sum(r.get("native", 0) for r in all_items),
        "pages_cp1251": sum(r.get("cp1251", 0) for r in all_items),
        "pages_ocr": sum(r.get("ocr", 0) for r in all_items),
        "pages_blank": sum(r.get("blank", 0) for r in all_items),
        "pages_err": sum(r.get("err", 0) for r in all_items),
        "total_chars": sum(r.get("chars", 0) for r in all_items),
    }
    payload = {
        "updated_at": time.strftime("%Y-%m-%dT%H:%M:%S"),
        "totals": totals,
        "meta": extra_meta or {},
        "items": all_items,
        "errors": errors,
        "skipped": skipped,
    }
    atomic_write_text(MANIFEST_JSON, json.dumps(payload, ensure_ascii=False, indent=2))

    # Also write compact CSV
    fieldnames = [
        "status", "group", "page_count", "native", "cp1251", "ocr",
        "blank", "err", "chars", "ocr_lang", "sha256", "source", "output", "error",
    ]
    tmp_csv = MANIFEST_CSV.with_name(MANIFEST_CSV.name + ".tmp")
    with open(tmp_csv, "w", encoding="utf-8-sig", newline="") as f:
        w = csv.DictWriter(f, fieldnames=fieldnames, extrasaction="ignore")
        w.writeheader()
        for r in all_items:
            w.writerow(r)
        for r in errors:
            w.writerow(r)
        for r in skipped:
            w.writerow(r)
    os.replace(tmp_csv, MANIFEST_CSV)


def save_progress(data: dict[str, Any]) -> None:
    payload = {"updated_at": time.strftime("%Y-%m-%dT%H:%M:%S"), **data}
    atomic_write_text(PROGRESS_JSON, json.dumps(payload, ensure_ascii=False, indent=2))


def find_pilot_entries(unique: list[dict[str, Any]]) -> list[dict[str, Any]]:
    targets = [
        "ca-brpgm15_kbr.pdf",
        "лъэпкъым и шхэпс .pdf",
        "circassian lexicography.pdf",
    ]
    found: list[dict[str, Any]] = []
    seen_sha: set[str] = set()

    for e in unique:
        p = Path(e["source"])
        nl = p.name.lower()
        pl = e["source"].lower()
        matched = False
        if nl in targets:
            matched = True
        elif nl == "sokr.pdf" and "kumakhov 1989" in pl:
            matched = True
        elif nl == "titul.pdf" and "shagirov ii tom" in pl:
            matched = True
        if matched and e["sha256"] not in seen_sha:
            seen_sha.add(e["sha256"])
            found.append(e)
    return found


def run_ocr_batch(
    ocr_queue: list[tuple[dict[str, Any], list[int], int]],
    workers: int,
    done_by_sha: dict[str, dict[str, Any]],
    skipped: list[dict[str, Any]],
    errors: list[dict[str, Any]],
    phase_label: str,
) -> None:
    """
    Process OCR queue sorted smallest-OCR-pages-first using a shared ProcessPoolExecutor.
    Each item is (entry, ocr_page_indices, total_page_count).
    """
    if not ocr_queue:
        print(f"[{phase_label}] No OCR PDFs to process.")
        return

    ocr_queue.sort(key=lambda x: (len(x[1]), x[2]))
    total_pdfs = len(ocr_queue)
    total_ocr_pages = sum(len(x[1]) for x in ocr_queue)
    print(f"[{phase_label}] Starting OCR for {total_pdfs} PDFs ({total_ocr_pages} OCR pages) with {workers} workers...")

    t_start = time.time()
    pages_done = 0
    pdfs_done = 0
    pages_err = 0

    with ProcessPoolExecutor(max_workers=workers, initializer=_worker_init) as pool:
        for pdf_idx, (entry, ocr_pages, page_count) in enumerate(ocr_queue, start=1):
            sha = entry["sha256"]
            cache_dir = PAGE_CACHE_DIR / sha[:12]
            uncached = [
                p for p in ocr_pages
                if not (cache_dir / f"p{p + 1:05d}.txt").exists()
            ]
            already_cached = len(ocr_pages) - len(uncached)
            pages_done += already_cached

            pdf_t0 = time.time()
            if uncached:
                tasks = [(entry["source"], p, sha, entry["ocr_lang"]) for p in uncached]
                futures = [pool.submit(_ocr_single_page_task, t) for t in tasks]
                pdf_done_here = 0
                for fut in as_completed(futures):
                    try:
                        _, _, status, _, err = fut.result()
                        if status == "err":
                            pages_err += 1
                    except Exception:
                        pages_err += 1
                    pdf_done_here += 1
                    pages_done += 1
                    # Periodic progress update for large PDFs
                    if pdf_done_here % 25 == 0 or pdf_done_here == len(uncached):
                        elapsed = max(0.001, time.time() - t_start)
                        rate = pages_done / elapsed
                        eta_min = (total_ocr_pages - pages_done) / max(0.01, rate) / 60.0
                        save_progress({
                            "phase": phase_label,
                            "pdfs_done": pdfs_done,
                            "pdfs_total": total_pdfs,
                            "current_pdf": Path(entry["source"]).name,
                            "current_pdf_progress": f"{already_cached + pdf_done_here}/{len(ocr_pages)}",
                            "pages_done": pages_done,
                            "pages_total": total_ocr_pages,
                            "pages_err": pages_err,
                            "rate_pps": round(rate, 2),
                            "eta_min": round(eta_min, 1),
                        })

            rec = assemble_ocr_pdf(entry)
            pdfs_done += 1
            if rec.get("status") == "done":
                done_by_sha[sha] = rec
            else:
                errors.append(rec)

            save_manifest(done_by_sha, skipped, errors, {"phase": phase_label})
            elapsed = max(0.001, time.time() - t_start)
            rate = pages_done / elapsed
            eta_min = (total_ocr_pages - pages_done) / max(0.01, rate) / 60.0
            pdf_dt = time.time() - pdf_t0
            print(
                f"  [{pdf_idx}/{total_pdfs}] {Path(entry['source']).name} "
                f"({page_count}p, ocr={len(ocr_pages)}, lang={entry['ocr_lang']}) "
                f"-> {rec['status']} in {pdf_dt:.1f}s | "
                f"total {pages_done}/{total_ocr_pages}p ({rate:.2f} p/s, ETA {eta_min:.1f}m)",
                flush=True,
            )


def main() -> int:
    ap = argparse.ArgumentParser(description="Hybrid Circassian PDF -> TXT converter")
    ap.add_argument("--dry-run", action="store_true", help="Scan, dedup, and report stats only")
    ap.add_argument("--pilot", action="store_true", help="Run end-to-end test on 5 representative PDFs")
    ap.add_argument("--phase", choices=["fast", "ocr", "all"], default="all", help="Execution phase")
    ap.add_argument("--workers", type=int, default=min(8, os.cpu_count() or 4), help="Parallel OCR workers")
    args = ap.parse_args()

    if not Path(TESSERACT_CMD).exists():
        print(f"ERROR: Tesseract not found at {TESSERACT_CMD}", file=sys.stderr)
        return 1

    OUT_ROOT.mkdir(parents=True, exist_ok=True)
    t0 = time.time()
    print("Discovering PDFs...", flush=True)
    sources = discover_sources()
    print(f"Discovered {len(sources)} PDF files across configured roots. Hashing for SHA-256 dedup...", flush=True)
    unique, skipped = build_inventory(sources)
    dup_count = sum(1 for s in skipped if s.get("status") == "skipped_duplicate")
    empty_count = sum(1 for s in skipped if s.get("status") == "skipped_empty")
    inv_err = [s for s in skipped if s.get("status") == "error"]
    print(
        f"Inventory: {len(unique)} unique | {dup_count} duplicates | "
        f"{empty_count} empty | {len(inv_err)} errors ({time.time() - t0:.1f}s)",
        flush=True,
    )

    if args.pilot:
        pilot_entries = find_pilot_entries(unique)
        print(f"PILOT: selected {len(pilot_entries)} representative PDFs:", flush=True)
        done_by_sha = load_manifest()
        errors: list[dict[str, Any]] = []
        fast_list: list[dict[str, Any]] = []
        ocr_queue: list[tuple[dict[str, Any], list[int], int]] = []
        for e in pilot_entries:
            info = scan_pdf_pages(e["source"])
            print(
                f"  - {Path(e['source']).name}: {info['page_count']}p | "
                f"native={info['native']} cp1251={info['cp1251']} blank={info['blank']} "
                f"ocr={len(info['ocr_pages'])} lang={e['ocr_lang']} err={info['open_error']}",
                flush=True,
            )
            if info["open_error"]:
                errors.append({**e, "status": "error", "error": info["open_error"]})
            elif not info["ocr_pages"]:
                fast_list.append(e)
            else:
                ocr_queue.append((e, info["ocr_pages"], info["page_count"]))

        for e in fast_list:
            rec = extract_all_pages_for_fast_pdf(e)
            if rec["status"] == "done":
                done_by_sha[e["sha256"]] = rec
            else:
                errors.append(rec)
            print(
                f"  [PILOT FAST] {Path(e['source']).name} -> {rec['status']} "
                f"(native={rec['native']}, cp1251={rec['cp1251']}, blank={rec['blank']}, chars={rec['chars']})",
                flush=True,
            )

        if ocr_queue:
            run_ocr_batch(ocr_queue, min(args.workers, 4), done_by_sha, skipped, errors, "pilot")
        else:
            save_manifest(done_by_sha, skipped, errors, {"phase": "pilot"})

        print(f"PILOT complete. Manifest: {MANIFEST_JSON}", flush=True)
        return 0

    done_by_sha = load_manifest()
    if done_by_sha:
        print(f"Resume: {len(done_by_sha)} PDFs already completed in manifest with existing .txt.", flush=True)

    # Scan pages of pending unique PDFs (parallel + cached by sha256)
    scan_cache = load_scan_cache()
    fast_list = []
    ocr_queue = []
    errors = list(inv_err)
    total_pages = 0
    total_native = 0
    total_cp1251 = 0
    total_blank = 0
    total_ocr = 0
    already_done_count = 0
    lang_counts: dict[str, int] = {}

    to_process: list[dict[str, Any]] = []
    to_scan: list[dict[str, Any]] = []
    for e in unique:
        sha = e["sha256"]
        if not args.dry_run and sha in done_by_sha:
            already_done_count += 1
            continue
        to_process.append(e)
        if sha not in scan_cache:
            to_scan.append(e)

    t_scan = time.time()
    if to_scan:
        print(f"Scanning {len(to_scan)} uncached PDFs ({len(to_process) - len(to_scan)} cached) with {args.workers} workers...", flush=True)
        with ProcessPoolExecutor(max_workers=args.workers, initializer=_worker_init) as pool:
            futs = [pool.submit(_scan_pdf_task, e) for e in to_scan]
            scanned = 0
            for fut in as_completed(futs):
                try:
                    sha, info = fut.result()
                    scan_cache[sha] = info
                except Exception as ex:
                    print(f"  [SCAN WORKER ERR] {ex}", flush=True)
                scanned += 1
                if scanned % 25 == 0 or scanned == len(to_scan):
                    save_scan_cache(scan_cache)
                    print(f"  [scan] {scanned}/{len(to_scan)} PDFs ({time.time() - t_scan:.1f}s)", flush=True)
    else:
        print(f"All {len(to_process)} pending PDFs loaded from scan cache.", flush=True)

    for e in to_process:
        sha = e["sha256"]
        info = scan_cache.get(sha)
        if not info:
            continue
        if info.get("open_error"):
            errors.append({
                **e,
                "status": "error",
                "page_count": 0,
                "error": f"open failed: {info['open_error']}",
            })
            print(f"  [OPEN ERR] {Path(e['source']).name}: {info['open_error']}", flush=True)
            continue

        total_pages += info["page_count"]
        total_native += info["native"]
        total_cp1251 += info["cp1251"]
        total_blank += info["blank"]
        total_ocr += len(info["ocr_pages"])
        if not info["ocr_pages"]:
            fast_list.append(e)
        else:
            ocr_queue.append((e, info["ocr_pages"], info["page_count"]))
            lang_counts[e["ocr_lang"]] = lang_counts.get(e["ocr_lang"], 0) + len(info["ocr_pages"])

    print(
        f"Scan done in {time.time() - t_scan:.1f}s | already_done={already_done_count} | "
        f"fast_pdfs={len(fast_list)} | ocr_pdfs={len(ocr_queue)} | open_errs={len(errors) - len(inv_err)}",
        flush=True,
    )
    print(
        f"Page breakdown (pending): total={total_pages} | native={total_native} | "
        f"cp1251={total_cp1251} | blank={total_blank} | ocr={total_ocr}",
        flush=True,
    )
    if lang_counts:
        print(f"OCR page counts by lang: {lang_counts}", flush=True)

    if args.dry_run:
        # Print top 10 largest OCR PDFs for visibility
        top_ocr = sorted(ocr_queue, key=lambda x: -len(x[1]))[:10]
        if top_ocr:
            print("Top 10 OCR PDFs by OCR page count:")
            for e, ocr_p, pc in top_ocr:
                print(f"  {len(ocr_p):4d}/{pc:4d}p [{e['ocr_lang']:7s}] {Path(e['source']).name}")
        return 0

    # Phase 1: FAST
    if args.phase in ("fast", "all"):
        if fast_list:
            print(f"[fast] Extracting {len(fast_list)} embedded-text/CP1251 PDFs...", flush=True)
            t_fast = time.time()
            for idx, e in enumerate(fast_list, start=1):
                rec = extract_all_pages_for_fast_pdf(e)
                if rec["status"] == "done":
                    done_by_sha[e["sha256"]] = rec
                else:
                    errors.append(rec)
                if idx % 25 == 0 or idx == len(fast_list):
                    save_manifest(done_by_sha, skipped, errors, {"phase": "fast"})
                    print(f"  [fast] {idx}/{len(fast_list)} PDFs done ({time.time() - t_fast:.1f}s)", flush=True)
        else:
            print("[fast] No pending fast PDFs.", flush=True)
        save_manifest(done_by_sha, skipped, errors, {"phase": "fast_complete"})

    # Phase 2: OCR
    if args.phase in ("ocr", "all"):
        run_ocr_batch(ocr_queue, args.workers, done_by_sha, skipped, errors, "ocr")
        save_manifest(done_by_sha, skipped, errors, {"phase": "complete"})

    total_time = time.time() - t0
    print(f"DONE in {total_time/60:.1f} min. Manifest: {MANIFEST_JSON}", flush=True)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
