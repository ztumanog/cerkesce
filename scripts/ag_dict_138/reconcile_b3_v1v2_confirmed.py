#!/usr/bin/env python3
"""AG-DICT-138 Batch B3-v1v2 reconciliation:
While M3 live integration is NO-GO, live lexemes.json derivations MUST reference
only morphemes present in BOTH legacy V1 (morphemes.json) AND V2 CONFIRMED
(morphemes_v2.json) per MorphemeReferenceContract.ts.

- Removes `derivation` from the 9 V2-only M-GHUAF1E lexemes (moved to HOLD).
- Links 9 verified V1+V2 CONFIRMED M-SHXUE reserve items from
  output/AG_DICT_138/candidate_pool_verified.json (engine HIGH, basePos noun/adj,
  same rootId, dialect compatible, no existing derivation).
- Updates docs/governance/reports/AG_DICT_138_MORPHEME_DECISIONS.csv.
- Total linked lexemes remains exactly 166 (16 existing + 150 applied).
"""

from __future__ import annotations

import argparse
import csv
import json
import shutil
import sys
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

REPO_ROOT = Path(r"D:\projeler\Cerkesce")
sys.path.insert(0, str(REPO_ROOT / "scripts"))
from canonical_safe_writer import compute_file_sha256, safe_write_canonical_json  # noqa: E402

LING_DIR = REPO_ROOT / "public" / "data" / "linguistic"
LEX_PATH = LING_DIR / "lexemes.json"
V1_PATH = LING_DIR / "morphemes.json"
V2_PATH = LING_DIR / "morphemes_v2.json"
OUT_DIR = REPO_ROOT / "output" / "AG_DICT_138"
SNAPSHOT_DIR = OUT_DIR / "snapshots"
CSV_PATH = REPO_ROOT / "docs" / "governance" / "reports" / "AG_DICT_138_MORPHEME_DECISIONS.csv"

TASK_ID = "AG-DICT-138-BATCH-B3-V1V2"
OWNER = "gravity-agent"

REMOVE_GHUAF1E_IDS = [
    "L-LHAGHUGHUAF-E",
    "L-KBD-00536",
    "L-GURY-UEGHUAF-E",
    "L-GHETK-UGHUAF-E",
    "L-SHCHTEGHUAF-E",
    "L-KEEGHESHYGHUAF-E",
    "L-UETYGHUAF-E",
    "L-KEEBYRSEIGHUAF-E",
    "L-LEZHYGHUAF-E",
]
REMOVE_SET = set(REMOVE_GHUAF1E_IDS)
MANUAL_EXCLUDE_IDS = {
    "L-BERESKESHXUE",
    "L-PY-EGHUEY",
    "L-SHCHTYGHUEY",
    "L-LHELHEGHUEY",
    "L-ZY-ETYGHUEY",
    "L-KHUGHUAF-E",
}


def sort_key_generic(x: dict[str, Any]) -> tuple:
    has_tr = 1 if (x.get("meaningTr") or "").strip() else 0
    d_rank = 2 if x["dialect"] in ("ADY", "COMMON") else 1
    conf = 1 if x.get("engineConfidenceLevel") == "HIGH" else 0
    return (-conf, -has_tr, -d_rank, x["lexemeId"])


def main() -> None:
    parser = argparse.ArgumentParser()
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--dry-run", action="store_true")
    mode.add_argument("--apply", action="store_true")
    args = parser.parse_args()

    v1_ids = {m["id"] for m in json.loads(V1_PATH.read_text(encoding="utf-8"))}
    v2_confirmed = {
        m["id"]
        for m in json.loads(V2_PATH.read_text(encoding="utf-8"))
        if m.get("idStatus") == "CONFIRMED"
    }
    assert "M-SHXUE" in v1_ids and "M-SHXUE" in v2_confirmed
    assert "M-GHUAF1E" not in v1_ids and "M-GHUAF1E" in v2_confirmed

    lexes = json.loads(LEX_PATH.read_text(encoding="utf-8"))
    lex_by_id = {l["id"]: l for l in lexes}
    verified = json.loads((OUT_DIR / "candidate_pool_verified.json").read_text(encoding="utf-8"))

    # Confirm the 9 M-GHUAF1E lexemes currently have derivation.morphemeIds == ["M-GHUAF1E"]
    for lid in REMOVE_GHUAF1E_IDS:
        lx = lex_by_id[lid]
        assert (lx.get("derivation") or {}).get("morphemeIds") == ["M-GHUAF1E"], f"Unexpected derivation on {lid}"

    # Pick 9 clean V1+V2 CONFIRMED M-SHXUE reserves
    reserves: list[dict[str, Any]] = []
    for c in sorted(verified["M-SHXUE"], key=sort_key_generic):
        lid = c["lexemeId"]
        if lid in REMOVE_SET or lid in MANUAL_EXCLUDE_IDS:
            continue
        if not c.get("engineMatched") or c.get("engineConfidenceLevel") != "HIGH":
            continue
        if c.get("basePos") not in ("noun", "adj"):
            continue
        lx = lex_by_id.get(lid)
        if not lx or lx.get("derivation"):
            continue
        if lx.get("rootId") != c["rootId"] or lx.get("dialect") != c["dialect"]:
            continue
        reserves.append(c)
        if len(reserves) == 9:
            break

    assert len(reserves) == 9, f"Expected 9 clean M-SHXUE reserves, found {len(reserves)}"
    add_by_id = {c["lexemeId"]: c for c in reserves}
    all_touched = REMOVE_SET | set(add_by_id.keys())
    assert len(all_touched) == 18

    print("Plan: remove 9 V2-only M-GHUAF1E -> HOLD; add 9 V1+V2 CONFIRMED M-SHXUE:")
    for c in reserves:
        print(f"  + {c['lexemeId']:22s} | {c['dialect']:6s} | {c['form']} <- {c['baseForm']} ({c['baseLexemeId']})")

    if args.dry_run:
        print("DRY_RUN complete.")
        return

    sha_before = compute_file_sha256(LEX_PATH)
    SNAPSHOT_DIR.mkdir(parents=True, exist_ok=True)
    snap_path = SNAPSHOT_DIR / "lexemes.pre_batch_b3_v1v2.json"
    shutil.copy2(LEX_PATH, snap_path)
    assert compute_file_sha256(snap_path) == sha_before

    def _transform(data: list[dict[str, Any]]) -> list[dict[str, Any]]:
        for lx in data:
            lid = lx.get("id")
            if lid in REMOVE_SET:
                lx.pop("derivation", None)
            elif lid in add_by_id:
                c = add_by_id[lid]
                lx["derivation"] = {
                    "rootIds": [c["rootId"]],
                    "morphemeIds": ["M-SHXUE"],
                    "rule": c["rule"],
                    "structure": c["structure"],
                    "source": f"AG-DICT-138 (base:{c['baseLexemeId']}, V1+V2-CONFIRMED:M-SHXUE, engine:MorphologyAnalyzer)",
                }
        return data

    def _validate(data: list[dict[str, Any]]) -> list[str]:
        errs: list[str] = []
        if len(data) != 49179:
            errs.append(f"lexeme count changed: {len(data)}")
        linked = 0
        for lx in data:
            d = lx.get("derivation")
            mids = d.get("morphemeIds") if isinstance(d, dict) else None
            if isinstance(mids, list) and mids:
                linked += 1
                for mid in mids:
                    if mid not in v1_ids or mid not in v2_confirmed:
                        errs.append(f"{lx.get('id')}: {mid} not in V1 intersect V2 CONFIRMED")
        if linked != 166:
            errs.append(f"expected 166 linked lexemes, got {linked}")
        return errs

    def _verify_diff(before: list[dict[str, Any]], after: list[dict[str, Any]]) -> tuple[bool, str, int]:
        if len(before) != len(after):
            return False, "length mismatch", 0
        changed = 0
        for b, a in zip(before, after):
            if b == a:
                continue
            lid = b.get("id")
            if lid not in all_touched:
                return False, f"unexpected lexeme modified: {lid}", changed
            b_copy = {k: v for k, v in b.items() if k != "derivation"}
            a_copy = {k: v for k, v in a.items() if k != "derivation"}
            if b_copy != a_copy:
                return False, f"non-derivation field modified on {lid}", changed
            changed += 1
        if changed != 18:
            return False, f"expected 18 changed lexemes, got {changed}", changed
        return True, "ok", changed

    res = safe_write_canonical_json(
        LEX_PATH,
        owner=OWNER,
        transform=_transform,
        task_id=TASK_ID,
        expected_base_sha256=sha_before,
        repo_root=REPO_ROOT,
        require_git_head=True,
        validate=_validate,
        verify_diff=_verify_diff,
    )

    # Update decision CSV
    with CSV_PATH.open("r", encoding="utf-8", newline="") as fh:
        reader = csv.DictReader(fh)
        fieldnames = reader.fieldnames or []
        rows = list(reader)

    updated_rm = 0
    updated_add = 0
    for row in rows:
        lid = row["lexemeId"]
        if lid in REMOVE_SET and row["morphemeId"] == "M-GHUAF1E":
            row["batch"] = "NONE"
            row["decision"] = "HOLD"
            row["reason"] = "v2_only_blocked_while_m3_nogo"
            updated_rm += 1
        elif lid in add_by_id and row["morphemeId"] == "M-SHXUE":
            row["batch"] = "B3"
            row["decision"] = "APPLY"
            row["reason"] = "base_attested+same_root+engine_HIGH+V1_V2_CONFIRMED+M-SHXUE"
            updated_add += 1
    assert updated_rm == 9, f"expected 9 CSV M-GHUAF1E rows updated, got {updated_rm}"
    assert updated_add == 9, f"expected 9 CSV M-SHXUE rows updated, got {updated_add}"

    with CSV_PATH.open("w", encoding="utf-8", newline="") as fh:
        w = csv.DictWriter(fh, fieldnames=fieldnames)
        w.writeheader()
        w.writerows(rows)

    manifest = {
        "taskId": TASK_ID,
        "timestamp": datetime.now(timezone.utc).isoformat().replace("+00:00", "Z"),
        "shaBefore": sha_before,
        "shaAfter": res["shaAfter"],
        "snapshot": str(snap_path),
        "changedCount": res["changedCount"],
        "removedGhuaf1eIds": REMOVE_GHUAF1E_IDS,
        "addedShxueIds": list(add_by_id.keys()),
    }
    manifest_path = SNAPSHOT_DIR / "batch_b3_v1v2_manifest.json"
    manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    print(f"APPLY PASS batch B3-v1v2: {sha_before[:12]} -> {res['shaAfter'][:12]} (changed {res['changedCount']})")
    print(f"CSV updated: 9 M-GHUAF1E -> HOLD, 9 M-SHXUE -> APPLY")
    print(f"Manifest: {manifest_path}")


if __name__ == "__main__":
    main()
