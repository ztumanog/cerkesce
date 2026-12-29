#!/usr/bin/env python3
"""ADY-111 kapanış tamamlama: 79 ADY-111 kaydında eksik kanonik alanları doldurur.
- etymologyType: 'native' (ADY-110 içe aktarma hattı varsayılanı)
- ipa: convert_ady_ipa(form) + ipaSource 'alphabet-ady-016' (yalnız boş olan 7 kayıt)
"""
from __future__ import annotations
import argparse, json, shutil, sys
from datetime import datetime, timezone
from pathlib import Path

REPO_ROOT = Path(r"D:\projeler\Cerkesce")
sys.path.insert(0, str(REPO_ROOT / "scripts"))
from canonical_safe_writer import compute_file_sha256, safe_write_canonical_json
from ady_ingestion_pipeline import convert_ady_ipa

LEX = REPO_ROOT / "public" / "data" / "linguistic" / "lexemes.json"
SNAP = REPO_ROOT / "output" / "AG_DICT_138" / "closure" / "lexemes.pre_ady111_metadata.json"

def insert_after(d: dict, after: str, key: str, value):
    if key in d:
        return
    out = {}
    placed = False
    for k, v in d.items():
        out[k] = v
        if k == after:
            out[key] = value
            placed = True
    if not placed:
        out[key] = value
    d.clear(); d.update(out)

def main():
    ap = argparse.ArgumentParser()
    g = ap.add_mutually_exclusive_group(required=True)
    g.add_argument("--dry-run", action="store_true")
    g.add_argument("--apply", action="store_true")
    args = ap.parse_args()

    lexes = json.loads(LEX.read_text(encoding="utf-8"))
    targets = [x for x in lexes if str(x.get("id", "")).startswith("ADY-111-")]
    assert len(targets) == 79, len(targets)

    plans = []
    for x in targets:
        et_missing = not (x.get("etymologyType") or "").strip()
        ipa_missing = not (x.get("ipa") or "").strip()
        ipa = convert_ady_ipa(x["form"]) if ipa_missing else None
        plans.append((x["id"], et_missing, ipa_missing, ipa))
    print("to fill etymologyType:", sum(p[1] for p in plans), "ipa:", sum(p[2] for p in plans))
    for p in plans:
        if p[2]:
            print("  ipa", p[0], p[3])
    if args.dry_run:
        print("DRY_RUN complete.")
        return

    sha_before = compute_file_sha256(LEX)
    SNAP.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(LEX, SNAP)
    assert compute_file_sha256(SNAP) == sha_before

    def _transform(data):
        for x in data:
            if not str(x.get("id", "")).startswith("ADY-111-"):
                continue
            if not (x.get("ipa") or "").strip():
                x["ipa"] = convert_ady_ipa(x["form"])
                insert_after(x, "ipa", "ipaSource", "alphabet-ady-016")
            if not (x.get("etymologyType") or "").strip():
                insert_after(x, "isLemma", "etymologyType", "native")
        return data

    def _validate(data):
        errs = []
        if len(data) != 49179:
            errs.append(f"lexeme count changed: {len(data)}")
        for x in data:
            if str(x.get("id", "")).startswith("ADY-111-"):
                if not (x.get("ipa") or "").strip():
                    errs.append(f"{x['id']} ipa empty")
                if not (x.get("etymologyType") or "").strip():
                    errs.append(f"{x['id']} etymologyType empty")
        return errs

    def _verify_diff(before, after):
        if len(before) != len(after):
            return False, "length mismatch", 0
        changed = 0
        for b, a in zip(before, after):
            if b == a:
                continue
            if not str(b.get("id", "")).startswith("ADY-111-"):
                return False, f"unexpected lexeme modified: {b.get('id')}", changed
            extra = set(a) - set(b)
            if not extra <= {"ipa", "ipaSource", "etymologyType"}:
                return False, f"unexpected keys on {b.get('id')}: {extra}", changed
            for k in b:
                if a.get(k) != b.get(k):
                    if k == "ipa" and not (b.get("ipa") or "").strip():
                        continue
                    return False, f"existing field modified on {b.get('id')}: {k}", changed
            changed += 1
        return True, "ok", changed

    res = safe_write_canonical_json(
        LEX, owner="gravity-agent", transform=_transform,
        task_id="ADY-111-METADATA-COMPLETE", expected_base_sha256=sha_before,
        repo_root=REPO_ROOT, require_git_head=True, validate=_validate, verify_diff=_verify_diff,
    )
    manifest = {
        "taskId": "ADY-111-METADATA-COMPLETE",
        "timestamp": datetime.now(timezone.utc).isoformat().replace("+00:00", "Z"),
        "shaBefore": sha_before, "shaAfter": res["shaAfter"], "changedCount": res["changedCount"],
        "etymologyTypeFilled": sum(p[1] for p in plans), "ipaFilled": sum(p[2] for p in plans),
    }
    (SNAP.parent / "ady111_metadata_manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print("APPLY PASS:", res["shaAfter"][:12], "changed", res["changedCount"])

if __name__ == "__main__":
    main()
