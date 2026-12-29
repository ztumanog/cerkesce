#!/usr/bin/env python3
"""AG-DICT-138 Package B: Select 3 reversible batches of up to 50 strictly
verified, base-attested, same-root, MorphologyAnalyzer-corroborated derivations
(all pointing strictly to CONFIRMED M3 V2 morphemes), and write the audit CSV:
  docs/governance/reports/AG_DICT_138_MORPHEME_DECISIONS.csv
"""

from __future__ import annotations

import csv
import json
import re
from pathlib import Path
from typing import Any

REPO_ROOT = Path(r"D:\projeler\Cerkesce")
LING_DIR = REPO_ROOT / "public" / "data" / "linguistic"
OUT_DIR = REPO_ROOT / "output" / "AG_DICT_138"
CSV_PATH = REPO_ROOT / "docs" / "governance" / "reports" / "AG_DICT_138_MORPHEME_DECISIONS.csv"

CAUSATIVE_TR_RE = re.compile(
    r"(ettir|t[ıiuü]r|d[ıiuü]r|sağla|kıl|hale getir|bırak|kavur|yatıştır|yükselt|"
    r"sakinleştir|aldat|ikna|eğit|kızdır|korkut|üşüt|büyüt|küçült|azalt|çoğalt|"
    r"durdur|söndür|uyandır|ağlat|güldür|oturt|yatır|kaldır|pişir|kaynat|ısıt|soğut|"
    r"kurut|ıslat|düzelt|yakmak|yetiştir|kestir|devir|gıcırdat|alıştır|uzat|kısalt|"
    r"temizle|kirlet|yumuşat|sertleştir|hızlandır|yavaşlat|zenginleştir|fakirleştir|"
    r"kolaylaştır|zorlaştır|açtır|kapattır|göster|bildir|öğret|hatırlat|unuttur|okut|"
    r"yazdır|yürüt|koştur|bindirmek|indirmek|taşımak|getirt|yollat|verdir|aldır|"
    r"çalıştır|dinlendir|doyur|acık|susa|ürkt|ürküt|şaşırt|sevindir|üzmek|tedırgın)",
    re.IGNORECASE,
)

PRIVATIVE_TR_RE = re.compile(
    r"(s[ıiuü]z\b|s[ıiuü]z[,;.\s)]|yok\b|olmayan|bilmeyen|görmeyen|duymayan|etmeyen|"
    r"korkmaz|mahrum|eksik|belirsiz|meçhul|muğlak|kusursuz|hatasız|sayısız|eşsiz|"
    r"umutsuz|ümit|yararsız|faydasız|boşuna|mesleksiz|akılsız|kuşkusuz|saf\b|"
    r"huysuz|görgüsüz|ruhsuz|cansız|halsiz|güçsüz|sabırsız|merhametsiz|ahlaksız|"
    r"utanmaz|insafsız|imansız|dinsiz|sahipsiz|evsiz|barksız|parasız|işsiz|evli olmayan|"
    r"değersiz|anlamsız|sebepsiz|nedensiz|izinsiz|bilgisiz|eğitimsiz|terbiyesiz|rahat)",
    re.IGNORECASE,
)

MANUAL_EXCLUDE_IDS = {
    # Homonym / non-transparent semantic pairs identified during spot audit
    "L-BERESKESHXUE",   # бэрэскэшхуэ 'cuma günü' <- бэрэскэ 'tatil günü'
    "L-PY-EGHUEY",      # пыӀэгъуей 'rahatsız' <- пыӀэ 'şapka' (homonym mismatch)
    "L-SHCHTYGHUEY",    # щтыгъуей 'don' <- щтын 'donmak'
    "L-LHELHEGHUEY",    # лъэлъэгъуей 'sık, yoğun' <- лъэлъэн 'dökülmek'
    "L-ZY-ETYGHUEY",    # зыӀэтыгъуей <- зыӀэт 'kriko'
    "L-KHUGHUAF-E",     # хъугъуафӀэ <- хъу 'erkek (canlı)' (homonym mismatch)
}

EXISTING_ISSUE_NOTES = {
    "L-ADY-M80-1210": "existing_audit: missing derivation.rootIds (preserved untouched)",
    "L-ADY-S81-0349": "existing_audit: missing derivation.rootIds and lexeme.rootId (preserved untouched)",
    "L-ADY-T87-024": "existing_audit: missing derivation.rootIds (preserved untouched)",
    "L-BZAGUE": "existing_audit: missing derivation.source (preserved untouched)",
}


def sort_key_causative(x: dict[str, Any]) -> tuple:
    has_cue = 1 if CAUSATIVE_TR_RE.search(x.get("meaningTr") or "") else 0
    # Prefer balanced dialects (ADY/COMMON boost slightly so batches aren't KBD-only)
    d_rank = 2 if x["dialect"] in ("ADY", "COMMON") else 1
    conf = 1 if x.get("engineConfidenceLevel") == "HIGH" else 0
    return (-conf, -has_cue, -d_rank, x["lexemeId"])


def sort_key_privative(x: dict[str, Any]) -> tuple:
    has_cue = 1 if PRIVATIVE_TR_RE.search(x.get("meaningTr") or "") else 0
    d_rank = 2 if x["dialect"] in ("ADY", "COMMON") else 1
    conf = 1 if x.get("engineConfidenceLevel") == "HIGH" else 0
    return (-conf, -has_cue, -d_rank, x["lexemeId"])


def sort_key_generic(x: dict[str, Any]) -> tuple:
    has_tr = 1 if (x.get("meaningTr") or "").strip() else 0
    d_rank = 2 if x["dialect"] in ("ADY", "COMMON") else 1
    conf = 1 if x.get("engineConfidenceLevel") == "HIGH" else 0
    return (-conf, -has_tr, -d_rank, x["lexemeId"])


def main() -> None:
    lexes = json.loads((LING_DIR / "lexemes.json").read_text(encoding="utf-8"))
    morphemes = json.loads((LING_DIR / "morphemes_v2.json").read_text(encoding="utf-8"))
    m_by_id = {m["id"]: m for m in morphemes}
    verified: dict[str, list[dict[str, Any]]] = json.loads(
        (OUT_DIR / "candidate_pool_verified.json").read_text(encoding="utf-8")
    )

    # Audit existing 16 derivation.morphemeIds
    existing_rows: list[dict[str, Any]] = []
    existing_ids: set[str] = set()
    for l in lexes:
        d = l.get("derivation")
        if isinstance(d, dict) and d.get("morphemeIds"):
            existing_ids.add(l["id"])
            mids = d.get("morphemeIds") or []
            statuses = [m_by_id.get(mid, {}).get("idStatus", "MISSING") for mid in mids]
            assert all(s == "CONFIRMED" for s in statuses), f"Existing non-CONFIRMED morpheme on {l['id']}: {mids} {statuses}"
            existing_rows.append({
                "batch": "EXISTING",
                "decision": "EXISTING_AUDIT",
                "lexemeId": l["id"],
                "form": l.get("form") or l.get("lemma") or "",
                "dialect": l.get("dialect") or "",
                "pos": l.get("pos") or "",
                "rootId": l.get("rootId") or "",
                "morphemeId": "|".join(mids),
                "morphemeStatus": "|".join(statuses),
                "rule": d.get("rule") or "",
                "structure": d.get("structure") or "",
                "baseLexemeId": "",
                "baseForm": "",
                "engineMatched": "N/A",
                "engineConfidenceLevel": "N/A",
                "engineTokens": "",
                "reason": EXISTING_ISSUE_NOTES.get(l["id"], "existing_audit: CONFIRMED morpheme verified"),
            })
    assert len(existing_rows) == 16, f"Expected 16 existing derivations, found {len(existing_rows)}"

    # Track all decisions
    chosen_ids: set[str] = set()
    decision_rows: list[dict[str, Any]] = []

    def add_row(c: dict[str, Any], batch: str, decision: str, reason: str) -> None:
        mid = c["morphemeId"]
        decision_rows.append({
            "batch": batch,
            "decision": decision,
            "lexemeId": c["lexemeId"],
            "form": c["form"],
            "dialect": c["dialect"],
            "pos": c["pos"],
            "rootId": c["rootId"],
            "morphemeId": mid,
            "morphemeStatus": m_by_id[mid]["idStatus"],
            "rule": c["rule"],
            "structure": c["structure"],
            "baseLexemeId": c["baseLexemeId"],
            "baseForm": c["baseForm"],
            "engineMatched": str(c.get("engineMatched", False)),
            "engineConfidenceLevel": c.get("engineConfidenceLevel", ""),
            "engineTokens": "|".join(c.get("engineTokens") or []),
            "reason": reason,
        })

    # --- Batch B1: M-GA causative verbs (50 items) ---
    b1_pool = sorted(verified["M-GA"], key=sort_key_causative)
    b1_selected: list[dict[str, Any]] = []
    for c in b1_pool:
        if c["lexemeId"] in existing_ids or c["lexemeId"] in chosen_ids:
            continue
        if not c["engineMatched"] or c["engineConfidenceLevel"] != "HIGH":
            add_row(c, "NONE", "HOLD", "engine_not_high_or_unmatched")
            continue
        if c["lexemeId"] in MANUAL_EXCLUDE_IDS:
            add_row(c, "NONE", "REVIEW", "excluded_homonym_or_semantic_review")
            continue
        if len(b1_selected) < 50 and CAUSATIVE_TR_RE.search(c.get("meaningTr") or ""):
            b1_selected.append(c)
            chosen_ids.add(c["lexemeId"])
            add_row(c, "B1", "APPLY", "base_attested+same_root+engine_HIGH+causative_gloss")
        else:
            add_row(c, "NONE", "REVIEW", "deferred_reserve_beyond_b1_50")

    # Top up B1 if <50 from remaining clean HIGH M-GA items
    if len(b1_selected) < 50:
        for c in b1_pool:
            if len(b1_selected) >= 50:
                break
            if c["lexemeId"] in existing_ids or c["lexemeId"] in chosen_ids:
                continue
            if c["engineMatched"] and c["engineConfidenceLevel"] == "HIGH" and c["lexemeId"] not in MANUAL_EXCLUDE_IDS:
                b1_selected.append(c)
                chosen_ids.add(c["lexemeId"])
                for r in decision_rows:
                    if r["lexemeId"] == c["lexemeId"] and r["morphemeId"] == "M-GA":
                        r["batch"] = "B1"
                        r["decision"] = "APPLY"
                        r["reason"] = "base_attested+same_root+engine_HIGH"
                        break

    # --- Batch B2: M-NSHE2 privative/caritive (50 items, basePos in noun/adj only) ---
    b2_pool = sorted(verified["M-NSHE2"], key=sort_key_privative)
    b2_selected: list[dict[str, Any]] = []
    for c in b2_pool:
        if c["lexemeId"] in existing_ids or c["lexemeId"] in chosen_ids:
            continue
        if not c["engineMatched"] or c["engineConfidenceLevel"] != "HIGH":
            add_row(c, "NONE", "HOLD", "engine_not_high_or_unmatched")
            continue
        if c["basePos"] not in ("noun", "adj"):
            add_row(c, "NONE", "HOLD", f"excluded_basePos_{c['basePos']}_homonym_risk")
            continue
        if c["lexemeId"] in MANUAL_EXCLUDE_IDS:
            add_row(c, "NONE", "REVIEW", "excluded_homonym_or_semantic_review")
            continue
        if len(b2_selected) < 50 and PRIVATIVE_TR_RE.search(c.get("meaningTr") or ""):
            b2_selected.append(c)
            chosen_ids.add(c["lexemeId"])
            add_row(c, "B2", "APPLY", "base_attested+same_root+engine_HIGH+privative_gloss")
        else:
            add_row(c, "NONE", "REVIEW", "deferred_reserve_beyond_b2_50")

    if len(b2_selected) < 50:
        for c in b2_pool:
            if len(b2_selected) >= 50:
                break
            if c["lexemeId"] in existing_ids or c["lexemeId"] in chosen_ids:
                continue
            if (
                c["engineMatched"]
                and c["engineConfidenceLevel"] == "HIGH"
                and c["basePos"] in ("noun", "adj")
                and c["lexemeId"] not in MANUAL_EXCLUDE_IDS
            ):
                b2_selected.append(c)
                chosen_ids.add(c["lexemeId"])
                for r in decision_rows:
                    if r["lexemeId"] == c["lexemeId"] and r["morphemeId"] == "M-NSHE2":
                        r["batch"] = "B2"
                        r["decision"] = "APPLY"
                        r["reason"] = "base_attested+same_root+engine_HIGH"
                        break

    # --- Batch B3: Diversified derivational suffixes (up to 50 items) ---
    b3_selected: list[dict[str, Any]] = []
    b3_quotas = [
        ("M-C1YQ1U", 12, None),
        ("M-GUEY", 15, {"verb"}),
        ("M-GHUAF1E", 15, {"verb"}),
        ("M-SHXUE", 33, {"noun", "adj"}),
    ]
    for mid, cap, allowed_bpos in b3_quotas:
        pool = sorted(verified[mid], key=sort_key_generic)
        taken_here = 0
        for c in pool:
            if c["lexemeId"] in existing_ids or c["lexemeId"] in chosen_ids:
                continue
            if not c["engineMatched"] or c["engineConfidenceLevel"] != "HIGH":
                add_row(c, "NONE", "HOLD", "engine_not_high_or_unmatched")
                continue
            if c["lexemeId"] in MANUAL_EXCLUDE_IDS:
                add_row(c, "NONE", "REVIEW", "excluded_homonym_or_semantic_review")
                continue
            if allowed_bpos is not None and c["basePos"] not in allowed_bpos:
                add_row(c, "NONE", "HOLD", f"excluded_basePos_{c['basePos']}_homonym_risk")
                continue
            if len(b3_selected) < 50 and taken_here < cap:
                b3_selected.append(c)
                chosen_ids.add(c["lexemeId"])
                taken_here += 1
                add_row(c, "B3", "APPLY", f"base_attested+same_root+engine_HIGH+{mid}")
            else:
                add_row(c, "NONE", "REVIEW", "deferred_reserve_beyond_b3_50")

    # Record M-MY-NEG (0/70 engine-corroborated) transparently as HOLD
    for c in verified["M-MY-NEG"]:
        if c["lexemeId"] in existing_ids or c["lexemeId"] in chosen_ids:
            continue
        add_row(c, "NONE", "HOLD", "engine_did_not_emit_my_token")

    # Save batch JSON files
    def write_batch(filename: str, batch_id: str, items: list[dict[str, Any]]) -> Path:
        payload = {
            "taskId": f"AG-DICT-138-BATCH-{batch_id}",
            "batchId": batch_id,
            "count": len(items),
            "items": [
                {
                    "lexemeId": c["lexemeId"],
                    "form": c["form"],
                    "dialect": c["dialect"],
                    "rootId": c["rootId"],
                    "morphemeId": c["morphemeId"],
                    "rule": c["rule"],
                    "structure": c["structure"],
                    "baseLexemeId": c["baseLexemeId"],
                    "baseForm": c["baseForm"],
                    "source": f"AG-DICT-138 (base:{c['baseLexemeId']}, V2-CONFIRMED:{c['morphemeId']}, engine:MorphologyAnalyzer)",
                }
                for c in items
            ],
        }
        p = OUT_DIR / filename
        p.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        return p

    p1 = write_batch("batch_b1_causative_mga.json", "B1", b1_selected)
    p2 = write_batch("batch_b2_privative_mnshe2.json", "B2", b2_selected)
    p3 = write_batch("batch_b3_aug_dim_diff_ease.json", "B3", b3_selected)

    # Write combined CSV
    CSV_PATH.parent.mkdir(parents=True, exist_ok=True)
    fieldnames = [
        "batch", "decision", "lexemeId", "form", "dialect", "pos", "rootId",
        "morphemeId", "morphemeStatus", "rule", "structure", "baseLexemeId",
        "baseForm", "engineMatched", "engineConfidenceLevel", "engineTokens", "reason",
    ]
    all_rows = existing_rows + decision_rows
    with CSV_PATH.open("w", encoding="utf-8", newline="") as fh:
        w = csv.DictWriter(fh, fieldnames=fieldnames)
        w.writeheader()
        w.writerows(all_rows)

    # Summary stats
    by_dec = {}
    for r in all_rows:
        by_dec[r["decision"]] = by_dec.get(r["decision"], 0) + 1
    b3_mids = {}
    for c in b3_selected:
        b3_mids[c["morphemeId"]] = b3_mids.get(c["morphemeId"], 0) + 1
    b1_dials = {}
    for c in b1_selected:
        b1_dials[c["dialect"]] = b1_dials.get(c["dialect"], 0) + 1
    b2_dials = {}
    for c in b2_selected:
        b2_dials[c["dialect"]] = b2_dials.get(c["dialect"], 0) + 1

    print(f"Batch B1 ({p1.name}): {len(b1_selected)} items | dialects={b1_dials}")
    print(f"Batch B2 ({p2.name}): {len(b2_selected)} items | dialects={b2_dials}")
    print(f"Batch B3 ({p3.name}): {len(b3_selected)} items | morphemes={b3_mids}")
    print(f"TOTAL APPLIED PLANNED: {len(b1_selected) + len(b2_selected) + len(b3_selected)} (16 -> {16 + len(b1_selected) + len(b2_selected) + len(b3_selected)})")
    print(f"CSV rows: {len(all_rows)} | by_decision={by_dec}")
    print(f"Saved CSV: {CSV_PATH}")


if __name__ == "__main__":
    main()
