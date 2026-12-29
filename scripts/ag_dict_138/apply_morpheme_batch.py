#!/usr/bin/env python3
"""AG-DICT-138 Package B: Apply a single reversible derivation.morphemeIds batch
to public/data/linguistic/lexemes.json via scripts/canonical_safe_writer.py.

Guards:
- Rejects any non-CONFIRMED V2 morphemeId
- Rejects any lexemeId that already has derivation.morphemeIds
- Rejects any rootId mismatch between batch spec and live lexeme
- Verifies diff touches ONLY `derivation` on the exact target lexeme IDs
- Saves pre-write snapshot + SHA-256 manifest under output/AG_DICT_138/snapshots/
"""

from __future__ import annotations

import argparse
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
MORPH_PATH = LING_DIR / "morphemes_v2.json"
SNAPSHOT_DIR = REPO_ROOT / "output" / "AG_DICT_138" / "snapshots"
OWNER = "gravity-agent"


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--batch", required=True, help="Path to batch JSON file")
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--dry-run", action="store_true")
    mode.add_argument("--apply", action="store_true")
    args = parser.parse_args()

    batch_path = Path(args.batch)
    batch = json.loads(batch_path.read_text(encoding="utf-8"))
    batch_id = batch["batchId"]
    task_id = batch["taskId"]
    items: list[dict[str, Any]] = batch["items"]
    target_by_id = {it["lexemeId"]: it for it in items}
    assert len(target_by_id) == len(items), f"Duplicate lexemeId in {batch_path}"

    # Verify all morphemes are CONFIRMED
    morphemes = json.loads(MORPH_PATH.read_text(encoding="utf-8"))
    m_by_id = {m["id"]: m for m in morphemes}
    for it in items:
        mid = it["morphemeId"]
        assert mid in m_by_id, f"Unknown morphemeId {mid}"
        assert m_by_id[mid]["idStatus"] == "CONFIRMED", f"Non-CONFIRMED morphemeId {mid}: {m_by_id[mid]['idStatus']}"

    sha_before = compute_file_sha256(LEX_PATH)
    lexes = json.loads(LEX_PATH.read_text(encoding="utf-8"))
    lex_by_id = {l["id"]: l for l in lexes}
    for lid, it in target_by_id.items():
        assert lid in lex_by_id, f"Missing lexemeId {lid}"
        lx = lex_by_id[lid]
        assert lx.get("rootId") == it["rootId"], f"rootId mismatch on {lid}: {lx.get('rootId')} != {it['rootId']}"
        assert lx.get("dialect") == it["dialect"], f"dialect mismatch on {lid}"
        d = lx.get("derivation")
        assert not (isinstance(d, dict) and d.get("morphemeIds")), f"{lid} already has derivation.morphemeIds"
        assert not (isinstance(d, dict) and len(d) > 0), f"{lid} already has non-empty derivation"

    print(f"Batch {batch_id} pre-check PASS: {len(items)} targets | lexemes={len(lexes)} | SHA={sha_before}")

    if args.dry_run:
        print(f"DRY_RUN complete for batch {batch_id}.")
        return

    SNAPSHOT_DIR.mkdir(parents=True, exist_ok=True)
    snap_path = SNAPSHOT_DIR / f"lexemes.pre_batch_{batch_id.lower()}.json"
    shutil.copy2(LEX_PATH, snap_path)
    assert compute_file_sha256(snap_path) == sha_before

    def _transform(data: list[dict[str, Any]]) -> list[dict[str, Any]]:
        for lx in data:
            lid = lx.get("id")
            if lid in target_by_id:
                it = target_by_id[lid]
                lx["derivation"] = {
                    "rootIds": [it["rootId"]],
                    "morphemeIds": [it["morphemeId"]],
                    "rule": it["rule"],
                    "structure": it["structure"],
                    "source": it["source"],
                }
        return data

    def _validate(data: list[dict[str, Any]]) -> list[str]:
        errs: list[str] = []
        if len(data) != 49099:
            errs.append(f"lexeme count changed: {len(data)}")
        for lx in data:
            lid = lx.get("id")
            if lid in target_by_id:
                d = lx.get("derivation") or {}
                mids = d.get("morphemeIds") or []
                if mids != [target_by_id[lid]["morphemeId"]]:
                    errs.append(f"{lid}: unexpected morphemeIds {mids}")
                if d.get("rootIds") != [target_by_id[lid]["rootId"]]:
                    errs.append(f"{lid}: unexpected rootIds {d.get('rootIds')}")
                if not d.get("source"):
                    errs.append(f"{lid}: missing derivation.source")
        return errs

    def _verify_diff(before: list[dict[str, Any]], after: list[dict[str, Any]]) -> tuple[bool, str, int]:
        if len(before) != len(after):
            return False, f"Length mismatch: {len(before)} != {len(after)}", 0
        changed = 0
        for b, a in zip(before, after):
            if b == a:
                continue
            lid = b.get("id")
            if lid not in target_by_id:
                return False, f"Unexpected non-target lexeme modified: {lid}", changed
            b_copy = {k: v for k, v in b.items() if k != "derivation"}
            a_copy = {k: v for k, v in a.items() if k != "derivation"}
            if b_copy != a_copy:
                return False, f"Non-derivation field modified on target {lid}", changed
            changed += 1
        if changed != len(target_by_id):
            return False, f"Expected {len(target_by_id)} changed lexemes, got {changed}", changed
        return True, "ok", changed

    res = safe_write_canonical_json(
        LEX_PATH,
        owner=OWNER,
        transform=_transform,
        task_id=task_id,
        expected_base_sha256=sha_before,
        repo_root=REPO_ROOT,
        require_git_head=True,
        validate=_validate,
        verify_diff=_verify_diff,
    )

    manifest = {
        "taskId": task_id,
        "batchId": batch_id,
        "timestamp": datetime.now(timezone.utc).isoformat().replace("+00:00", "Z"),
        "shaBefore": sha_before,
        "shaAfter": res["shaAfter"],
        "snapshot": str(snap_path),
        "changedCount": res["changedCount"],
        "lexemeIds": list(target_by_id.keys()),
    }
    manifest_path = SNAPSHOT_DIR / f"batch_{batch_id.lower()}_manifest.json"
    manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    print(f"APPLY PASS batch {batch_id}: {sha_before[:12]} -> {res['shaAfter'][:12]} (changed {res['changedCount']})")
    print(f"Manifest: {manifest_path}")


if __name__ == "__main__":
    main()
