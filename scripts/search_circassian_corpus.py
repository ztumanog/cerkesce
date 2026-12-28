#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Fast CLI search tool for the normalized Circassian OCR corpus SQLite FTS5 index.
"""

from __future__ import annotations

import argparse
import json
import re
import sqlite3
import sys
from pathlib import Path
from typing import Any

try:
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    sys.stderr.reconfigure(encoding="utf-8", errors="replace")
except Exception:
    pass

DEFAULT_DB = Path(r"D:\Belgeler\Adıgece\_ocr_norm\circassian_corpus.db")

# Query palochka normalization matching build_circassian_corpus_index.py
P1_RE = re.compile(r"\u04cf")
P2A_RE = re.compile(r"([А-Яа-яЁёӀ])[Іі]")
P2B_RE = re.compile(r"[Іі](?=[а-яёА-ЯЁӀ])")
P3A_RE = re.compile(r"([кпфцщтлчшхКПФЦЩТЛЧШХ])I(?=[аеёиоуыэюяАЕЁИОУЫЭЮЯьъ\s.,;:!?)\-»\"']|$)")
P3B_RE = re.compile(r"(?<![A-Za-z0-9])I(?=[эуаоиыеюяЭУАОИЫЕЮЯ])")
P3C_RE = re.compile(r"([А-Яа-яЁёӀ])I(?=[аеёиоуыэюя])")
P4A_RE = re.compile(r"([кпфцщтлчшхКПФЦЩТЛЧШХ])[!\[|](?=[аеёиоуыэюяАЕЁИОУЫЭЮЯ])")
P4B_RE = re.compile(r"([А-Яа-яЁёӀ])!(?=[аеёиоуыэюя])")
P5A_RE = re.compile(r"([кпфцщтлчшхКПФЦЩТЛЧШХ])1(?=[а-яёА-ЯЁӀ])")
P5B_RE = re.compile(r"(?<![A-Za-z0-9])1(?=[эуаоиыеюяЭУАОИЫЕЮЯ])")
P5C_RE = re.compile(r"([А-Яа-яЁёӀ])1(?=[аеёиоуыэюя])")
P5D_RE = re.compile(r"(?<![A-Za-zА-Яа-яЁёӀ0-9])([А-Яа-яЁёӀ]{2,}[кпфцщтлчшКПФЦЩТЛЧШ])1(?=$|[\s.,;:!?)\-»\"'—–])")
CIRC_MARKER_RE = re.compile(r"(э|къ|гъ|хъ|хь|лъ|пщ|дж|дз|жъ|шъ|чъ|уэ|Ӏ)")


def normalize_query_palochka(q: str) -> str:
    s = P1_RE.sub("Ӏ", q)
    s = P2A_RE.sub(r"\1Ӏ", s)
    s = P2B_RE.sub("Ӏ", s)
    s = P3A_RE.sub(r"\1Ӏ", s)
    s = P3B_RE.sub("Ӏ", s)
    s = P3C_RE.sub(r"\1Ӏ", s)
    s = P4A_RE.sub(r"\1Ӏ", s)
    s = P4B_RE.sub(r"\1Ӏ", s)
    s = P5A_RE.sub(r"\1Ӏ", s)
    s = P5B_RE.sub("Ӏ", s)
    s = P5C_RE.sub(r"\1Ӏ", s)
    s = P5D_RE.sub(lambda m: m.group(1) + "Ӏ" if CIRC_MARKER_RE.search(m.group(1).lower()) else m.group(0), s)
    return s


def prepare_fts_query(q: str) -> str:
    """Quote plain tokens safely for FTS5 while keeping AND/OR/NOT, quoted phrases, and trailing *."""
    q = q.strip()
    if not q:
        return q
    if '"' in q:
        return q
    ops = {"AND", "OR", "NOT", "NEAR"}
    parts = q.split()
    out: list[str] = []
    for p in parts:
        if p in ops:
            out.append(p)
        elif p.endswith("*") and len(p) > 1:
            stem = p[:-1].replace('"', '""')
            out.append(f'"{stem}"*')
        else:
            escaped = p.replace('"', '""')
            out.append(f'"{escaped}"')
    return " ".join(out)


def print_stats(con: sqlite3.Connection, db_path: Path, as_json: bool) -> None:
    row = con.execute(
        """
        SELECT
            COUNT(*),
            SUM(page_count),
            SUM(native_pages),
            SUM(cp1251_pages),
            SUM(ocr_pages),
            SUM(chars_raw),
            SUM(chars_norm),
            SUM(palochka_fixes),
            SUM(dehyphen_fixes)
        FROM documents
        """
    ).fetchone()
    groups = con.execute(
        "SELECT group_name, COUNT(*), SUM(page_count) FROM documents GROUP BY group_name ORDER BY COUNT(*) DESC"
    ).fetchall()
    methods = con.execute(
        "SELECT method, COUNT(*) FROM pages GROUP BY method ORDER BY COUNT(*) DESC"
    ).fetchall()
    data = {
        "db_path": str(db_path),
        "db_size_mb": round(db_path.stat().st_size / 1024 / 1024, 2),
        "documents": row[0],
        "pages_total": row[1],
        "native_pages": row[2],
        "cp1251_pages": row[3],
        "ocr_pages": row[4],
        "chars_raw": row[5],
        "chars_norm": row[6],
        "palochka_fixes": row[7],
        "dehyphen_fixes": row[8],
        "groups": {g: {"docs": c, "pages": p} for g, c, p in groups},
        "page_methods": {m: c for m, c in methods},
    }
    if as_json:
        print(json.dumps(data, ensure_ascii=False, indent=2))
        return
    print(f"DB: {data['db_path']} ({data['db_size_mb']} MB)")
    print(f"Documents: {data['documents']} | Pages: {data['pages_total']} (native={data['native_pages']}, cp1251={data['cp1251_pages']}, ocr={data['ocr_pages']})")
    print(f"Chars: raw={data['chars_raw']:,} | norm={data['chars_norm']:,}")
    print(f"Fixes: palochka={data['palochka_fixes']:,} | dehyphen={data['dehyphen_fixes']:,}")
    print("Groups:", ", ".join(f"{g}={v['docs']}d/{v['pages']}p" for g, v in data["groups"].items()))
    print("Page methods:", ", ".join(f"{m}={c}" for m, c in data["page_methods"].items()))


def build_filters(args: argparse.Namespace) -> tuple[list[str], list[Any]]:
    where: list[str] = []
    params: list[Any] = []
    if args.book:
        where.append("d.title LIKE ?")
        params.append(f"%{args.book}%")
    if args.group:
        where.append("d.group_name = ?")
        params.append(args.group)
    if args.method:
        where.append("p.method = ?")
        params.append(args.method)
    return where, params


def search_fts(con: sqlite3.Connection, query: str, args: argparse.Namespace) -> tuple[int, list[dict[str, Any]]]:
    fts_q = prepare_fts_query(query)
    where, params = build_filters(args)
    where_sql = (" AND " + " AND ".join(where)) if where else ""

    count_sql = f"""
        SELECT COUNT(*)
        FROM pages_fts
        JOIN pages p ON p.page_id = pages_fts.rowid
        JOIN documents d ON d.doc_id = p.doc_id
        WHERE pages_fts MATCH ? {where_sql}
    """
    total_hits = con.execute(count_sql, [fts_q, *params]).fetchone()[0]

    sql = f"""
        SELECT
            d.group_name,
            d.title,
            d.source_pdf,
            d.raw_txt,
            d.norm_txt,
            p.page_num,
            p.method,
            bm25(pages_fts) AS score,
            snippet(pages_fts, 1, '«', '»', '…', 24) AS snip,
            p.text_raw
        FROM pages_fts
        JOIN pages p ON p.page_id = pages_fts.rowid
        JOIN documents d ON d.doc_id = p.doc_id
        WHERE pages_fts MATCH ? {where_sql}
        ORDER BY score
        LIMIT ?
    """
    rows = con.execute(sql, [fts_q, *params, args.limit]).fetchall()
    results = []
    for r in rows:
        item = {
            "group": r[0],
            "title": r[1],
            "source_pdf": r[2],
            "raw_txt": r[3],
            "norm_txt": r[4],
            "page": r[5],
            "method": r[6],
            "score": round(r[7], 4),
            "snippet": re.sub(r"\s+", " ", r[8]).strip(),
        }
        if args.raw:
            raw_excerpt = re.sub(r"\s+", " ", r[9] or "").strip()
            item["raw_excerpt"] = raw_excerpt[:260] + ("…" if len(raw_excerpt) > 260 else "")
        results.append(item)
    return total_hits, results


def search_regex(con: sqlite3.Connection, pattern: str, args: argparse.Namespace) -> tuple[int, list[dict[str, Any]]]:
    rx = re.compile(pattern, re.IGNORECASE)
    where, params = build_filters(args)
    where_sql = ("WHERE " + " AND ".join(where)) if where else ""

    sql = f"""
        SELECT d.group_name, d.title, d.source_pdf, d.raw_txt, d.norm_txt, p.page_num, p.method, p.text_norm, p.text_raw
        FROM pages p
        JOIN documents d ON d.doc_id = p.doc_id
        {where_sql}
        ORDER BY d.doc_id, p.page_num
    """
    total_hits = 0
    results: list[dict[str, Any]] = []
    for g, title, source_pdf, raw_txt, norm_txt, page_num, method, text, text_raw in con.execute(sql, params):
        m = rx.search(text)
        if not m:
            continue
        total_hits += 1
        if len(results) < args.limit:
            s = max(0, m.start() - 60)
            e = min(len(text), m.end() + 80)
            snippet = text[s:m.start()] + "«" + m.group(0) + "»" + text[m.end():e]
            snippet = re.sub(r"\s+", " ", snippet).strip()
            item = {
                "group": g,
                "title": title,
                "source_pdf": source_pdf,
                "raw_txt": raw_txt,
                "norm_txt": norm_txt,
                "page": page_num,
                "method": method,
                "score": None,
                "snippet": snippet,
            }
            if args.raw:
                raw_excerpt = re.sub(r"\s+", " ", text_raw or "").strip()
                item["raw_excerpt"] = raw_excerpt[:260] + ("…" if len(raw_excerpt) > 260 else "")
            results.append(item)
    return total_hits, results


def main() -> int:
    ap = argparse.ArgumentParser(description="Search normalized Circassian OCR corpus (SQLite FTS5)")
    ap.add_argument("query", nargs="?", help="Search query (FTS5 terms or regex with --regex)")
    ap.add_argument("--db", default=str(DEFAULT_DB), help="Path to circassian_corpus.db")
    ap.add_argument("--raw-query", action="store_true", help="Do not normalize palochka variants in query")
    ap.add_argument("--raw", action="store_true", help="Include original unnormalized OCR excerpt from pages.text_raw")
    ap.add_argument("--regex", action="store_true", help="Use Python regex search across normalized pages")
    ap.add_argument("--book", help="Filter by document title substring")
    ap.add_argument("--group", help="Filter by source group (e.g. Adigece, Downloads_sozluk)")
    ap.add_argument("--method", choices=["native", "cp1251", "ocr", "blank"], help="Filter by extraction method")
    ap.add_argument("--limit", type=int, default=20, help="Maximum results to print (default: 20)")
    ap.add_argument("--json", action="store_true", help="Output JSON")
    ap.add_argument("--stats", action="store_true", help="Print corpus statistics and exit")
    args = ap.parse_args()

    db_path = Path(args.db)
    if not db_path.exists():
        print(f"ERROR: Database not found: {db_path}", file=sys.stderr)
        return 1

    con = sqlite3.connect(f"file:{db_path.as_posix()}?mode=ro", uri=True)
    try:
        if args.stats:
            print_stats(con, db_path, args.json)
            return 0

        if not args.query:
            ap.error("query is required unless --stats is given")

        eff_query = args.query if args.raw_query else normalize_query_palochka(args.query)
        if args.regex:
            total_hits, results = search_regex(con, eff_query, args)
        else:
            total_hits, results = search_fts(con, eff_query, args)

        if args.json:
            print(json.dumps({
                "query_raw": args.query,
                "query_normalized": eff_query,
                "mode": "regex" if args.regex else "fts5",
                "total_hits": total_hits,
                "shown": len(results),
                "results": results,
            }, ensure_ascii=False, indent=2))
            return 0

        print(f"Query: {args.query!r} -> {eff_query!r} | mode={'regex' if args.regex else 'fts5'} | hits={total_hits} (showing {len(results)})")
        for i, r in enumerate(results, 1):
            sc = f" score={r['score']}" if r["score"] is not None else ""
            print(f"\n[{i}] {r['title']} | s.{r['page']} [{r['method']}] ({r['group']}){sc}")
            print(f"    source: {r['source_pdf']}")
            print(f"    {r['snippet']}")
            if args.raw and "raw_excerpt" in r:
                print(f"    raw: {r['raw_excerpt']}")
        return 0
    finally:
        con.close()


if __name__ == "__main__":
    raise SystemExit(main())
