#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Normalize Circassian palochka (Ӏ = U+04C0) and OCR artifacts across all
raw extracted PDF texts in D:\\Belgeler\\Adıgece\\_ocr_txt, mirror the
normalized files to D:\\Belgeler\\Adıgece\\_ocr_norm (leaving raw files
untouched), and build a page-level SQLite FTS5 full-text search database.
"""

from __future__ import annotations

import argparse
import json
import os
import re
import sqlite3
import sys
import time
from pathlib import Path
from typing import Any

try:
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    sys.stderr.reconfigure(encoding="utf-8", errors="replace")
except Exception:
    pass

RAW_ROOT = Path(r"D:\Belgeler\Adıgece\_ocr_txt")
RAW_MANIFEST = RAW_ROOT / "_manifest.json"
NORM_ROOT = Path(r"D:\Belgeler\Adıgece\_ocr_norm")
NORM_MANIFEST = NORM_ROOT / "_norm_manifest.json"
DB_PATH = NORM_ROOT / "circassian_corpus.db"

PAGE_HEADER_RE = re.compile(r"^===== SAYFA (\d+) \[([^\]]+)\] =====[ \t]*$", re.MULTILINE)
CTRL_RE = re.compile(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]")
MULTI_BLANK_RE = re.compile(r"\n{3,}")

# De-hyphenation: word letter + hyphen + newline + lowercase word letter
DEHYPHEN_RE = re.compile(
    r"([А-Яа-яЁёӀӏІіA-Za-zÇĞİÖŞÜçğıöşü])-\n([а-яёӀӏІіa-zçğıöşü])"
)

# P1: Small palochka U+04CF -> Capital/canonical palochka U+04C0
P1_RE = re.compile(r"\u04cf")

# P2: Ukrainian І/і attached to Cyrillic (standalone " І " Roman numeral preserved)
P2A_RE = re.compile(r"([А-Яа-яЁёӀ])[Іі]")
P2B_RE = re.compile(r"[Іі](?=[а-яёА-ЯЁӀ])")

# P3: Latin I in Cyrillic context (standalone " I " and Latin words preserved)
P3A_RE = re.compile(r"([кпфцщтлчшхКПФЦЩТЛЧШХ])I(?=[аеёиоуыэюяАЕЁИОУЫЭЮЯьъ\s.,;:!?)\-»\"']|$)")
P3B_RE = re.compile(r"(?<![A-Za-z0-9])I(?=[эуаоиыеюяЭУАОИЫЕЮЯ])")
P3C_RE = re.compile(r"([А-Яа-яЁёӀ])I(?=[аеёиоуыэюя])")

# P4: ! / [ / | OCR artifact inside Cyrillic
P4A_RE = re.compile(r"([кпфцщтлчшхКПФЦЩТЛЧШХ])[!\[|](?=[аеёиоуыэюяАЕЁИОУЫЭЮЯ])")
P4B_RE = re.compile(r"([А-Яа-яЁёӀ])!(?=[аеёиоуыэюя])")

# P5: Digit '1' OCR/keyboard palochka inside Cyrillic
P5A_RE = re.compile(r"([кпфцщтлчшхКПФЦЩТЛЧШХ])1(?=[а-яёА-ЯЁӀ])")
P5B_RE = re.compile(r"(?<![A-Za-z0-9])1(?=[эуаоиыеюяЭУАОИЫЕЮЯ])")
P5C_RE = re.compile(r"([А-Яа-яЁёӀ])1(?=[аеёиоуыэюя])")

# Safe token-level trailing ejective+'1' (e.g., нэхъыф1 -> нэхъыфӀ, preserves Russian footnotes like знак1)
P5D_RE = re.compile(r"(?<![A-Za-zА-Яа-яЁёӀ0-9])([А-Яа-яЁёӀ]{2,}[кпфцщтлчшКПФЦЩТЛЧШ])1(?=$|[\s.,;:!?)\-»\"'—–])")
CIRC_MARKER_RE = re.compile(r"(э|къ|гъ|хъ|хь|лъ|пщ|дж|дз|жъ|шъ|чъ|уэ|Ӏ)")


def atomic_write_text(path: Path, content: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_name(path.name + ".tmp")
    with open(tmp, "w", encoding="utf-8", newline="\n") as f:
        f.write(content)
    os.replace(tmp, path)


def normalize_page_text(text: str, method: str = "") -> tuple[str, dict[str, int]]:
    stats = {
        "dehyphen": 0,
        "p1_u04cf": 0,
        "p2_ukr_i": 0,
        "p3_latin_i": 0,
        "p4_bang_sym": 0,
        "p5_digit_1": 0,
    }
    if not text:
        return "", stats

    # 1. Basic cleanup
    s = text.replace("\r\n", "\n").replace("\r", "\n").replace("\u00ad", "")
    s = CTRL_RE.sub("", s)
    s = "\n".join(line.rstrip() for line in s.split("\n"))
    s = MULTI_BLANK_RE.sub("\n\n", s).strip()

    # 2. De-hyphenation across line breaks
    s, n = DEHYPHEN_RE.subn(r"\1\2", s)
    stats["dehyphen"] += n

    # 3. Palochka canonicalization (U+04C0 = Ӏ)
    # P1: U+04CF -> U+04C0
    s, n = P1_RE.subn("Ӏ", s)
    stats["p1_u04cf"] += n

    # P2: Ukrainian І/і attached to Cyrillic (standalone " І " kept intact)
    s, n1 = P2A_RE.subn(r"\1Ӏ", s)
    s, n2 = P2B_RE.subn("Ӏ", s)
    stats["p2_ukr_i"] += n1 + n2

    # P3: Latin I in Cyrillic context (standalone " I " and Latin words kept intact)
    s, n1 = P3A_RE.subn(r"\1Ӏ", s)
    s, n2 = P3B_RE.subn("Ӏ", s)
    s, n3 = P3C_RE.subn(r"\1Ӏ", s)
    stats["p3_latin_i"] += n1 + n2 + n3

    # P4: ! / [ / | OCR artifact inside Cyrillic
    s, n1 = P4A_RE.subn(r"\1Ӏ", s)
    s, n2 = P4B_RE.subn(r"\1Ӏ", s)
    stats["p4_bang_sym"] += n1 + n2

    # P5: Digit '1' OCR/keyboard palochka inside Cyrillic
    s, n1 = P5A_RE.subn(r"\1Ӏ", s)
    s, n2 = P5B_RE.subn("Ӏ", s)
    s, n3 = P5C_RE.subn(r"\1Ӏ", s)
    p5d_count = 0

    def _p5d_repl(m: re.Match[str]) -> str:
        nonlocal p5d_count
        stem = m.group(1)
        if CIRC_MARKER_RE.search(stem.lower()):
            p5d_count += 1
            return stem + "Ӏ"
        return m.group(0)

    s = P5D_RE.sub(_p5d_repl, s)
    stats["p5_digit_1"] += n1 + n2 + n3 + p5d_count

    return s, stats


def parse_raw_txt(raw_text: str) -> tuple[list[str], list[tuple[int, str, str]]]:
    """Return (header_lines, [(page_num, method, body), ...])."""
    matches = list(PAGE_HEADER_RE.finditer(raw_text))
    if not matches:
        return [], [(1, "unknown", raw_text.strip())]

    header_block = raw_text[:matches[0].start()].strip()
    header_lines = [l for l in header_block.splitlines() if l.strip()]

    pages: list[tuple[int, str, str]] = []
    for idx, m in enumerate(matches):
        page_num = int(m.group(1))
        method = m.group(2).strip()
        start = m.end()
        end = matches[idx + 1].start() if idx + 1 < len(matches) else len(raw_text)
        body = raw_text[start:end].strip()
        pages.append((page_num, method, body))

    return header_lines, pages


def init_db(db_path: Path) -> sqlite3.Connection:
    db_path.parent.mkdir(parents=True, exist_ok=True)
    if db_path.exists():
        db_path.unlink()
    con = sqlite3.connect(str(db_path))
    con.execute("PRAGMA synchronous = OFF")
    con.execute("PRAGMA journal_mode = MEMORY")
    con.execute("PRAGMA temp_store = MEMORY")
    con.execute("PRAGMA cache_size = -131072")  # 128 MB cache

    con.executescript(
        """
        CREATE TABLE documents (
            doc_id INTEGER PRIMARY KEY AUTOINCREMENT,
            sha256 TEXT UNIQUE NOT NULL,
            group_name TEXT NOT NULL,
            title TEXT NOT NULL,
            source_pdf TEXT NOT NULL,
            raw_txt TEXT NOT NULL,
            norm_txt TEXT NOT NULL,
            page_count INTEGER NOT NULL,
            native_pages INTEGER NOT NULL,
            cp1251_pages INTEGER NOT NULL,
            ocr_pages INTEGER NOT NULL,
            ocr_lang TEXT,
            chars_raw INTEGER NOT NULL,
            chars_norm INTEGER NOT NULL,
            palochka_fixes INTEGER NOT NULL,
            dehyphen_fixes INTEGER NOT NULL
        );

        CREATE TABLE pages (
            page_id INTEGER PRIMARY KEY AUTOINCREMENT,
            doc_id INTEGER NOT NULL REFERENCES documents(doc_id),
            doc_title TEXT NOT NULL,
            page_num INTEGER NOT NULL,
            method TEXT NOT NULL,
            text_raw TEXT NOT NULL,
            text_norm TEXT NOT NULL
        );

        CREATE INDEX idx_pages_doc_page ON pages(doc_id, page_num);
        CREATE INDEX idx_docs_group ON documents(group_name);

        CREATE VIRTUAL TABLE pages_fts USING fts5(
            doc_title,
            text_norm,
            content='pages',
            content_rowid='page_id',
            tokenize='unicode61 remove_diacritics 0'
        );
        """
    )
    return con


def main() -> int:
    ap = argparse.ArgumentParser(description="Normalize Circassian OCR corpus and build SQLite FTS5 index")
    ap.add_argument("--raw-manifest", default=str(RAW_MANIFEST))
    ap.add_argument("--norm-root", default=str(NORM_ROOT))
    ap.add_argument("--db", default=str(DB_PATH))
    args = ap.parse_args()

    t0 = time.time()
    raw_manifest_path = Path(args.raw_manifest)
    raw_root = raw_manifest_path.parent
    norm_root = Path(args.norm_root)
    db_path = Path(args.db)
    db_tmp = db_path.with_name(db_path.name + ".tmp")

    if not raw_manifest_path.exists():
        print(f"ERROR: Raw manifest not found: {raw_manifest_path}", file=sys.stderr)
        return 1

    mf = json.loads(raw_manifest_path.read_text(encoding="utf-8"))
    items = mf.get("items", [])
    print(f"Loaded {len(items)} completed documents from {raw_manifest_path}", flush=True)

    norm_root.mkdir(parents=True, exist_ok=True)
    con = init_db(db_tmp)

    global_stats = {
        "dehyphen": 0,
        "p1_u04cf": 0,
        "p2_ukr_i": 0,
        "p3_latin_i": 0,
        "p4_bang_sym": 0,
        "p5_digit_1": 0,
    }
    doc_records: list[dict[str, Any]] = []
    errors: list[dict[str, Any]] = []
    total_pages = 0
    total_chars_raw = 0
    total_chars_norm = 0

    for idx, item in enumerate(items, start=1):
        raw_txt_path = Path(item["output"])
        if not raw_txt_path.exists():
            errors.append({"source": item.get("source"), "error": f"missing raw txt: {raw_txt_path}"})
            continue

        rel = raw_txt_path.relative_to(raw_root)
        norm_txt_path = norm_root / rel
        title = Path(item["source"]).stem

        try:
            raw_text = raw_txt_path.read_text(encoding="utf-8")
        except Exception as e:
            errors.append({"source": item.get("source"), "error": f"read failed: {e}"})
            continue

        header_lines, parsed_pages = parse_raw_txt(raw_text)
        doc_stats = {k: 0 for k in global_stats}
        out_sections: list[str] = []
        page_rows: list[tuple[str, int, str, str]] = []
        chars_raw = 0
        chars_norm = 0

        for page_num, method, body in parsed_pages:
            chars_raw += len(body)
            norm_body, pstats = normalize_page_text(body, method)
            chars_norm += len(norm_body)
            for k, v in pstats.items():
                doc_stats[k] += v
                global_stats[k] += v
            out_sections.append(f"===== SAYFA {page_num} [{method}] =====\n{norm_body}\n")
            page_rows.append((title, page_num, method, body, norm_body))

        pal_fixes = (
            doc_stats["p1_u04cf"]
            + doc_stats["p2_ukr_i"]
            + doc_stats["p3_latin_i"]
            + doc_stats["p4_bang_sym"]
            + doc_stats["p5_digit_1"]
        )
        dehyph = doc_stats["dehyphen"]

        new_header = "\n".join(header_lines)
        if new_header:
            new_header += "\n"
        new_header += (
            f"# NORMALIZED: palochka=U+04C0 dehyphen=true "
            f"| PAL_FIXES: {pal_fixes} | DEHYPHEN: {dehyph}\n\n"
        )
        norm_full = new_header + "\n".join(out_sections)
        atomic_write_text(norm_txt_path, norm_full)

        cur = con.execute(
            """
            INSERT INTO documents (
                sha256, group_name, title, source_pdf, raw_txt, norm_txt,
                page_count, native_pages, cp1251_pages, ocr_pages, ocr_lang,
                chars_raw, chars_norm, palochka_fixes, dehyphen_fixes
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                item["sha256"],
                item.get("group", ""),
                title,
                item["source"],
                str(raw_txt_path),
                str(norm_txt_path),
                len(page_rows),
                item.get("native", 0),
                item.get("cp1251", 0),
                item.get("ocr", 0),
                item.get("ocr_lang", ""),
                chars_raw,
                chars_norm,
                pal_fixes,
                dehyph,
            ),
        )
        doc_id = cur.lastrowid
        con.executemany(
            "INSERT INTO pages (doc_id, doc_title, page_num, method, text_raw, text_norm) VALUES (?, ?, ?, ?, ?, ?)",
            [(doc_id, t, pn, m, tr, tn) for (t, pn, m, tr, tn) in page_rows],
        )

        total_pages += len(page_rows)
        total_chars_raw += chars_raw
        total_chars_norm += chars_norm
        doc_records.append({
            "sha256": item["sha256"],
            "group": item.get("group", ""),
            "title": title,
            "source": item["source"],
            "norm_txt": str(norm_txt_path),
            "page_count": len(page_rows),
            "ocr_pages": item.get("ocr", 0),
            "palochka_fixes": pal_fixes,
            "dehyphen_fixes": dehyph,
            **doc_stats,
        })

        if idx % 50 == 0 or idx == len(items):
            print(f"  [norm+db] {idx}/{len(items)} docs ({time.time() - t0:.1f}s) | pages={total_pages}", flush=True)

    print("Building FTS5 index...", flush=True)
    con.execute("INSERT INTO pages_fts(rowid, doc_title, text_norm) SELECT page_id, doc_title, text_norm FROM pages")
    con.execute("INSERT INTO pages_fts(pages_fts) VALUES ('optimize')")
    con.commit()
    con.execute("PRAGMA journal_mode = DELETE")
    con.execute("PRAGMA synchronous = FULL")
    con.close()

    os.replace(db_tmp, db_path)
    db_size_mb = db_path.stat().st_size / 1024 / 1024

    total_pal = (
        global_stats["p1_u04cf"]
        + global_stats["p2_ukr_i"]
        + global_stats["p3_latin_i"]
        + global_stats["p4_bang_sym"]
        + global_stats["p5_digit_1"]
    )
    top15 = sorted(doc_records, key=lambda r: -(r["palochka_fixes"] + r["dehyphen_fixes"]))[:15]
    manifest_out = {
        "updated_at": time.strftime("%Y-%m-%dT%H:%M:%S"),
        "raw_manifest": str(raw_manifest_path),
        "norm_root": str(norm_root),
        "db_path": str(db_path),
        "db_size_mb": round(db_size_mb, 2),
        "totals": {
            "docs_done": len(doc_records),
            "docs_err": len(errors),
            "pages_total": total_pages,
            "chars_raw": total_chars_raw,
            "chars_norm": total_chars_norm,
            "palochka_fixes_total": total_pal,
            **global_stats,
        },
        "top_15_fixed": [
            {
                "title": r["title"],
                "group": r["group"],
                "pages": r["page_count"],
                "palochka_fixes": r["palochka_fixes"],
                "dehyphen_fixes": r["dehyphen_fixes"],
            }
            for r in top15
        ],
        "errors": errors,
    }
    atomic_write_text(norm_root / "_norm_manifest.json", json.dumps(manifest_out, ensure_ascii=False, indent=2))

    print(
        f"DONE in {time.time() - t0:.1f}s | docs={len(doc_records)} | pages={total_pages} | "
        f"palochka_fixes={total_pal} | dehyphen={global_stats['dehyphen']} | "
        f"db={db_size_mb:.2f} MB | errs={len(errors)}",
        flush=True,
    )
    return 0 if not errors else 2


if __name__ == "__main__":
    raise SystemExit(main())
