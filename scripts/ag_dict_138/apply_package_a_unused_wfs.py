#!/usr/bin/env python3
"""AG-DICT-138 Package A: Remove 10 provably superseded 0-member Word Families.

Modifies ONLY public/data/linguistic/word_families.json and public/data/linguistic/families.json
via scripts/canonical_safe_writer.py (Task 118 lock + triple SHA-256 + atomic replace).
Writes docs/governance/reports/AG_DICT_138_UNUSED_WF_DECISIONS.csv and pre-write snapshots
under output/AG_DICT_138/snapshots/.
"""

from __future__ import annotations

import argparse
import csv
import hashlib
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
WF_PATH = LING_DIR / "word_families.json"
FAM_PATH = LING_DIR / "families.json"
LEX_PATH = LING_DIR / "lexemes.json"
ROOTS_PATH = LING_DIR / "roots.json"

SNAPSHOT_DIR = REPO_ROOT / "output" / "AG_DICT_138" / "snapshots"
CSV_PATH = REPO_ROOT / "docs" / "governance" / "reports" / "AG_DICT_138_UNUSED_WF_DECISIONS.csv"

TASK_ID = "AG-DICT-138-PACKAGE-A"
OWNER = "gravity-agent"

# Exactly 10 provably superseded 0-member duplicate shells
REMOVE_SPECS: list[dict[str, str]] = [
    {
        "wordFamilyId": "WF-BEMP",
        "replacementWfIds": "WF-BAMP",
        "evidence": "0 lexemes/roots reference WF-BEMP; superseded by WF-BAMP (R-BAMP).",
    },
    {
        "wordFamilyId": "WF-SAMP_EIMYH",
        "replacementWfIds": "WF-SAMP1E",
        "evidence": "0 lexemes/roots reference WF-SAMP_EIMYH; lexeme L-SAMP-EIMYHE (сампӀэимыхьэ) resides in WF-SAMP1E.",
    },
    {
        "wordFamilyId": "WF-ZEXEP_YK_YN",
        "replacementWfIds": "WF-P1Y-RAISE",
        "evidence": "0 lexemes/roots reference WF-ZEXEP_YK_YN; lexeme L-ZEXEP-YK-YN (зэхэпӀыкӀын) resides in WF-P1Y-RAISE.",
    },
    {
        "wordFamilyId": "WF-P_AK",
        "replacementWfIds": "WF-P1Y-RAISE",
        "evidence": "0 lexemes/roots reference WF-P_AK (rootId=null); lexeme L-P-AK-UE (пӀакӀуэ) resides in WF-P1Y-RAISE.",
    },
    {
        "wordFamilyId": "WF-ZETEP",
        "replacementWfIds": "WF-P1E-COVER|WF-P",
        "evidence": "0 lexemes/roots reference WF-ZETEP; L-ZETEP-A (зэтепӀа) is in WF-P1E-COVER and L-ZETEP-EN (зэтепӀэн) is in WF-P.",
    },
    {
        "wordFamilyId": "WF-PIE",
        "replacementWfIds": "WF-P1ASHCH1|WF-P1E",
        "evidence": "0 lexemes/roots reference WF-PIE; superseded by WF-P1ASHCH1 and WF-P1E.",
    },
    {
        "wordFamilyId": "WF-P_ASHCH_ERYSHCH",
        "replacementWfIds": "WF-P1ESHCH1",
        "evidence": "0 lexemes/roots reference WF-P_ASHCH_ERYSHCH; lexeme L-P-ASHCH-ERYSHCH-E (пӀащӀэрыщӀэ) resides in WF-P1ESHCH1.",
    },
    {
        "wordFamilyId": "WF-P_ASHCH_ETKHYTKHEU",
        "replacementWfIds": "WF-P1ESHCH1",
        "evidence": "0 lexemes/roots reference WF-P_ASHCH_ETKHYTKHEU; lexeme L-P-ASHCH-ETKHYTKHEU (пӀащӀэтхъытхъэу) resides in WF-P1ESHCH1.",
    },
    {
        "wordFamilyId": "WF-SHCHH",
        "replacementWfIds": "WF-BZHE|WF-PCHE|WF-SHHA",
        "evidence": "0 lexemes/roots reference WF-SHCHH (umbrella); superseded post-bb52a45e by WF-BZHE/WF-PCHE/WF-SHHA.",
    },
    {
        "wordFamilyId": "WF-SHHYE",
        "replacementWfIds": "WF-SHHA",
        "evidence": "0 lexemes/roots reference WF-SHHYE (umbrella); lexeme L-SHHXHE2 (щхьэ) resides in WF-SHHA.",
    },
]

TARGET_IDS = {row["wordFamilyId"] for row in REMOVE_SPECS}


def check_guards(wfs: list[dict[str, Any]], fams: list[dict[str, Any]], lexes: list[dict[str, Any]], roots: list[dict[str, Any]]) -> dict[str, int]:
    assert len(TARGET_IDS) == 10, f"Expected 10 unique targets, got {len(TARGET_IDS)}"
    for tid in TARGET_IDS:
        assert not tid.startswith("WF-NE"), f"Forbidden WF-NE target: {tid}"
        assert tid != "WF-BORROWING", f"Forbidden WF-BORROWING target: {tid}"

    wf_by_id = {w["id"]: w for w in wfs}
    fam_by_id = {f["id"]: f for f in fams}
    for tid in TARGET_IDS:
        assert tid in wf_by_id, f"Target missing in word_families.json: {tid}"
        assert tid in fam_by_id, f"Target missing in families.json: {tid}"
        assert not (wf_by_id[tid].get("lexemeIds") or []), f"Non-empty lexemeIds on {tid}"
        assert not (fam_by_id[tid].get("lexemeIds") or []), f"Non-empty family lexemeIds on {tid}"

    used_wf_ids = {l.get("wordFamilyId") for l in lexes if l.get("wordFamilyId")}
    for tid in TARGET_IDS:
        assert tid not in used_wf_ids, f"Lexeme still references {tid}"

    root_refs = [
        r.get("id")
        for r in roots
        if r.get("wordFamilyId") in TARGET_IDS
        or any(x in TARGET_IDS for x in (r.get("wordFamilyIds") or []))
    ]
    assert not root_refs, f"Roots still reference target WFs: {root_refs}"

    actual_unused = {w["id"] for w in wfs if w["id"] not in used_wf_ids}
    assert actual_unused == TARGET_IDS, f"Unused WF set mismatch: actual={sorted(actual_unused)} expected={sorted(TARGET_IDS)}"

    wf_member_counts: dict[str, int] = {}
    for l in lexes:
        wid = l.get("wordFamilyId")
        if wid:
            wf_member_counts[wid] = wf_member_counts.get(wid, 0) + 1
    return wf_member_counts


def write_csv(wfs: list[dict[str, Any]], fams: list[dict[str, Any]], wf_member_counts: dict[str, int], applied: bool) -> None:
    wf_by_id = {w["id"]: w for w in wfs}
    fam_by_id = {f["id"]: f for f in fams}
    CSV_PATH.parent.mkdir(parents=True, exist_ok=True)
    fieldnames = [
        "wordFamilyId",
        "rootId",
        "rootForm",
        "familyKind",
        "source",
        "lexemeCount",
        "decision",
        "replacementWfIds",
        "replacementLexemeCounts",
        "status",
        "evidence",
    ]
    with CSV_PATH.open("w", encoding="utf-8", newline="") as fh:
        writer = csv.DictWriter(fh, fieldnames=fieldnames)
        writer.writeheader()
        for spec in REMOVE_SPECS:
            wid = spec["wordFamilyId"]
            wf = wf_by_id[wid]
            fam = fam_by_id[wid]
            repl_ids = spec["replacementWfIds"].split("|")
            repl_counts = "|".join(f"{rid}:{wf_member_counts.get(rid, 0)}" for rid in repl_ids)
            writer.writerow(
                {
                    "wordFamilyId": wid,
                    "rootId": wf.get("rootId") or "",
                    "rootForm": wf.get("rootForm") or "",
                    "familyKind": fam.get("kind") or "",
                    "source": wf.get("_source") or "",
                    "lexemeCount": 0,
                    "decision": "REMOVE",
                    "replacementWfIds": spec["replacementWfIds"],
                    "replacementLexemeCounts": repl_counts,
                    "status": "APPLIED" if applied else "DRY_RUN",
                    "evidence": spec["evidence"],
                }
            )


def make_remover(label: str):
    def _transform(items: list[dict[str, Any]]) -> list[dict[str, Any]]:
        return [item for item in items if item.get("id") not in TARGET_IDS]

    def _validate(items: list[dict[str, Any]]) -> list[str]:
        errs: list[str] = []
        ids = [item.get("id") for item in items]
        if len(ids) != len(set(ids)):
            errs.append(f"{label}: duplicate IDs detected")
        leftover = sorted(TARGET_IDS.intersection(ids))
        if leftover:
            errs.append(f"{label}: target IDs still present: {leftover}")
        if not any(i == "WF-BORROWING" for i in ids):
            errs.append(f"{label}: WF-BORROWING missing")
        if sum(1 for i in ids if isinstance(i, str) and i.startswith("WF-NE")) != 46:
            errs.append(f"{label}: WF-NE* count changed from 46")
        return errs

    def _verify_diff(before: list[dict[str, Any]], after: list[dict[str, Any]]) -> tuple[bool, str, int]:
        removed = len(before) - len(after)
        if removed != 10:
            return False, f"{label}: expected 10 removed, got {removed}", removed
        before_kept = [x for x in before if x.get("id") not in TARGET_IDS]
        if before_kept != after:
            return False, f"{label}: non-target entries were modified or reordered", removed
        return True, "ok", removed

    return _transform, _validate, _verify_diff


def main() -> None:
    parser = argparse.ArgumentParser()
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--dry-run", action="store_true")
    mode.add_argument("--apply", action="store_true")
    args = parser.parse_args()

    wfs = json.loads(WF_PATH.read_text(encoding="utf-8"))
    fams = json.loads(FAM_PATH.read_text(encoding="utf-8"))
    lexes = json.loads(LEX_PATH.read_text(encoding="utf-8"))
    roots = json.loads(ROOTS_PATH.read_text(encoding="utf-8"))

    wf_member_counts = check_guards(wfs, fams, lexes, roots)

    wf_sha_before = compute_file_sha256(WF_PATH)
    fam_sha_before = compute_file_sha256(FAM_PATH)

    print(f"Pre-check PASS: word_families={len(wfs)} families={len(fams)} lexemes={len(lexes)} roots={len(roots)}")
    print(f"  word_families.json SHA-256: {wf_sha_before}")
    print(f"  families.json      SHA-256: {fam_sha_before}")
    print(f"  WF-NE* count: {sum(1 for w in wfs if w['id'].startswith('WF-NE'))}")
    print(f"  WF-BORROWING present: {any(w['id'] == 'WF-BORROWING' for w in wfs)}")
    print(f"  Target remove count: {len(TARGET_IDS)}")

    if args.dry_run:
        write_csv(wfs, fams, wf_member_counts, applied=False)
        print(f"DRY_RUN complete. Post-apply counts would be: word_families={len(wfs)-10}, families={len(fams)-10}")
        print(f"Decision CSV written: {CSV_PATH}")
        return

    # Save pre-write snapshots
    SNAPSHOT_DIR.mkdir(parents=True, exist_ok=True)
    wf_snap = SNAPSHOT_DIR / "word_families.pre_package_a.json"
    fam_snap = SNAPSHOT_DIR / "families.pre_package_a.json"
    shutil.copy2(WF_PATH, wf_snap)
    shutil.copy2(FAM_PATH, fam_snap)
    assert compute_file_sha256(wf_snap) == wf_sha_before
    assert compute_file_sha256(fam_snap) == fam_sha_before

    manifest = {
        "taskId": TASK_ID,
        "timestamp": datetime.now(timezone.utc).isoformat().replace("+00:00", "Z"),
        "before": {
            "word_families.json": wf_sha_before,
            "families.json": fam_sha_before,
            "wordFamilyCount": len(wfs),
            "familyCount": len(fams),
        },
        "snapshots": {
            "word_families.json": str(wf_snap),
            "families.json": str(fam_snap),
        },
        "removedIds": sorted(TARGET_IDS),
    }

    wf_t, wf_v, wf_d = make_remover("word_families.json")
    fam_t, fam_v, fam_d = make_remover("families.json")

    wf_res = safe_write_canonical_json(
        WF_PATH,
        owner=OWNER,
        transform=wf_t,
        task_id=TASK_ID,
        expected_base_sha256=wf_sha_before,
        repo_root=REPO_ROOT,
        require_git_head=True,
        validate=wf_v,
        verify_diff=wf_d,
    )
    fam_res = safe_write_canonical_json(
        FAM_PATH,
        owner=OWNER,
        transform=fam_t,
        task_id=TASK_ID,
        expected_base_sha256=fam_sha_before,
        repo_root=REPO_ROOT,
        require_git_head=True,
        validate=fam_v,
        verify_diff=fam_d,
    )

    manifest["after"] = {
        "word_families.json": wf_res["shaAfter"],
        "families.json": fam_res["shaAfter"],
        "wordFamilyCount": len(wfs) - 10,
        "familyCount": len(fams) - 10,
    }
    manifest_path = SNAPSHOT_DIR / "package_a_manifest.json"
    manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    write_csv(wfs, fams, wf_member_counts, applied=True)
    print(f"APPLY PASS: word_families.json {wf_sha_before[:12]} -> {wf_res['shaAfter'][:12]} (removed {wf_res['changedCount']})")
    print(f"APPLY PASS: families.json      {fam_sha_before[:12]} -> {fam_res['shaAfter'][:12]} (removed {fam_res['changedCount']})")
    print(f"Manifest: {manifest_path}")
    print(f"CSV:      {CSV_PATH}")


if __name__ == "__main__":
    main()
