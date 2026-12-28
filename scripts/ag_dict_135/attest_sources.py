# -*- coding: utf-8 -*-
"""
AG-DICT-135 — Kaynak tanıklığı toplayıcı (salt-okunur).

Girdi:
  output/AG_DICT_135/candidates_all.json
  output/AG_DICT_135/snapshot_4c5eea68/lexemes.json
  output/adigabze_harvest_20261226/deliverables/disk_adigabze_dictionary.sqlite
  output/amaltus_kumahov_tumu/AMALTUS_KUMAHOV_TUMU.csv
  D:/Belgeler/Adıgece/_ocr_norm/circassian_corpus.db
Çıktı:
  output/AG_DICT_135/attestations.json

Çalıştırma: python -I scripts/ag_dict_135/attest_sources.py
"""
import csv
import json
import os
import sqlite3
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
CANDS = os.path.join(ROOT, "output", "AG_DICT_135", "candidates_all.json")
SNAP_LEX = os.path.join(ROOT, "output", "AG_DICT_135", "snapshot_4c5eea68", "lexemes.json")
DISK_DB = os.path.join(
    ROOT, "output", "adigabze_harvest_20261226", "deliverables", "disk_adigabze_dictionary.sqlite"
)
AMALTUS = os.path.join(ROOT, "output", "amaltus_kumahov_tumu", "AMALTUS_KUMAHOV_TUMU.csv")
CORPUS_DB = r"D:\Belgeler\Adıgece\_ocr_norm\circassian_corpus.db"
OUT = os.path.join(ROOT, "output", "AG_DICT_135", "attestations.json")

PALO_BIG = "\u04c0"  # Ӏ
PALO_SMALL = "\u04cf"  # ӏ


def fkey(text):
    return (
        str(text or "")
        .lower()
        .replace(PALO_BIG, PALO_SMALL)
        .replace("1", PALO_SMALL)
        .replace("|", PALO_SMALL)
        .replace("\u0456", PALO_SMALL)
        .replace("\u0406", PALO_SMALL)
        .strip()
    )


def main():
    with open(CANDS, "r", encoding="utf-8") as fh:
        cands = json.load(fh)
    records = cands["records"]
    with open(SNAP_LEX, "r", encoding="utf-8") as fh:
        lexemes = json.load(fh)
    lex_sources = {l["id"]: [str(s) for s in (l.get("sources") or [])] for l in lexemes}

    ady_forms = {}
    kbd_forms = set()
    root_forms = set()
    for rec in records:
        ady_forms.setdefault(fkey(rec["adyForm"]), rec["adyForm"])
        for c in rec["candidates"]:
            kbd_forms.add(fkey(c["kbdForm"]))
            if c.get("rootForm"):
                root_forms.add(fkey(c["rootForm"]))
    # yalnız adayı olan kayıtlar için kbd/root formlar zaten toplandı.
    all_forms = set(ady_forms) | kbd_forms | root_forms
    all_forms.discard("")
    print("forms to attest:", len(all_forms), "ady", len(ady_forms), "kbd", len(kbd_forms), "root", len(root_forms))

    # ---- 1) Disk sözlük ----
    disk = {}
    con = sqlite3.connect(DISK_DB)
    cur = con.cursor()
    form_list = sorted(all_forms)
    CHUNK = 400
    for i in range(0, len(form_list), CHUNK):
        chunk = form_list[i : i + CHUNK]
        q = "select form_key, form, dialect, source_tier, sources_json, sources_count from entries where form_key in (%s)" % ",".join("?" * len(chunk))
        for key, form, dialect, tier, sj, sc in cur.execute(q, chunk):
            entry = disk.setdefault(key, {"total": 0, "tier2Sources": [], "tier3Sources": [], "dialects": [], "forms": []})
            entry["total"] += 1
            if dialect and dialect not in entry["dialects"]:
                entry["dialects"].append(dialect)
            if form not in entry["forms"]:
                entry["forms"].append(form)
            try:
                srcs = json.loads(sj or "[]")
            except Exception:
                srcs = []
            for s in srcs:
                name = str(s.get("source_name") or "")
                if not name:
                    continue
                st = str(s.get("source_tier") or tier or "")
                bucket = "tier2Sources" if st == "tier2_ref_dict" else ("tier3Sources" if st.startswith("tier3") else None)
                if bucket and name not in entry[bucket]:
                    entry[bucket].append(name)
    con.close()
    for e in disk.values():
        e["tier2Sources"] = sorted(e["tier2Sources"])[:8]
        e["tier3Sources"] = sorted(e["tier3Sources"])[:5]
    print("disk hits:", len(disk))

    # ---- 2) Amaltus / Kumakhov kök morfem ----
    amaltus = {}
    if os.path.exists(AMALTUS):
        with open(AMALTUS, "r", encoding="utf-8-sig", newline="") as fh:
            for row in csv.DictReader(fh):
                k = fkey(row.get("normalized_form"))
                if k not in root_forms and k not in all_forms:
                    continue
                if k in amaltus:
                    continue
                amaltus[k] = {
                    "evidenceClass": row.get("evidence_class") or "",
                    "page": row.get("kumahov_page") or "",
                    "evidenceText": (row.get("evidence_text") or "")[:200],
                }
    print("amaltus root hits:", len(amaltus))

    # ---- 3) Corpus FTS5 (yalnız formal/near-cognate adayı olan kayıtların formları) ----
    corpus_forms = set()
    for rec in records:
        eligible = any(
            ("CONVERSION_EXACT" in c["signals"])
            or ("REVERSE_DIALECT_VARIANT" in c["signals"])
            or (c["similarityScore"] >= 0.75 and "MEANING_SIMILARITY" in c["signals"])
            for c in rec["candidates"]
        )
        if not eligible:
            continue
        corpus_forms.add(fkey(rec["adyForm"]))
        for c in rec["candidates"]:
            corpus_forms.add(fkey(c["kbdForm"]))
    corpus_forms.discard("")
    corpus = {}
    if os.path.exists(CORPUS_DB) and corpus_forms:
        ccon = sqlite3.connect("file:%s?mode=ro" % CORPUS_DB.replace("\\", "/"), uri=True)
        ccur = ccon.cursor()
        for k in sorted(corpus_forms):
            # FTS5 büyük palochka U+04C0 ile indeksli; sorgu formu küçük palochkayı büyüğe çevir
            qform = k.replace(PALO_SMALL, PALO_BIG).replace('"', "")
            try:
                ids = ccur.execute(
                    "select rowid from pages_fts where pages_fts match ? limit 5",
                    ('"%s"' % qform,),
                ).fetchall()
                total = ccur.execute(
                    "select count(*) from pages_fts where pages_fts match ?",
                    ('"%s"' % qform,),
                ).fetchone()[0]
                rows = []
                if ids:
                    ph = ",".join("?" * len(ids))
                    rows = ccur.execute(
                        "select doc_title, page_num from pages where page_id in (%s)" % ph,
                        [r[0] for r in ids],
                    ).fetchall()
            except Exception as exc:  # pragma: no cover
                rows, total = [], 0
                print("fts err", k, exc, file=sys.stderr)
            if total:
                corpus[k] = {
                    "hits": int(total),
                    "samples": [{"doc": r[0], "page": r[1]} for r in rows[:3]],
                }
        ccon.close()
    print("corpus hits:", len(corpus), "queried:", len(corpus_forms))

    out = {
        "meta": {
            "task": "AG-DICT-135",
            "diskDb": os.path.relpath(DISK_DB, ROOT),
            "corpusQueried": len(corpus_forms),
        },
        "forms": {
            k: {
                "disk": disk.get(k),
                "amaltus": amaltus.get(k),
                "corpus": corpus.get(k),
            }
            for k in sorted(all_forms)
        },
        "lexemeSources": lex_sources,
    }
    with open(OUT, "w", encoding="utf-8") as fh:
        json.dump(out, fh, ensure_ascii=False)
    print("wrote", OUT, os.path.getsize(OUT))


if __name__ == "__main__":
    main()
