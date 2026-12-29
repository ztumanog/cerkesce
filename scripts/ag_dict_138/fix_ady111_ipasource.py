#!/usr/bin/env python3
"""ADY-111: 7 adet convert_ady_ipa ile üretilen IPA'nın ipaSource alanını alphabet-ady-016 yapar."""
import json, sys
from pathlib import Path
REPO_ROOT = Path(r"D:\projeler\Cerkesce")
sys.path.insert(0, str(REPO_ROOT / "scripts"))
from canonical_safe_writer import compute_file_sha256, safe_write_canonical_json
LEX = REPO_ROOT / "public" / "data" / "linguistic" / "lexemes.json"
TARGETS = {"ADY-111-0037","ADY-111-0040","ADY-111-0045","ADY-111-0047","ADY-111-0053","ADY-111-0054","ADY-111-0056"}
lex = json.loads(LEX.read_text(encoding="utf-8"))
sha = compute_file_sha256(LEX)
def _t(data):
    for x in data:
        if x.get("id") in TARGETS:
            x["ipaSource"] = "alphabet-ady-016"
    return data
def _v(data):
    return [] if all(x.get("ipaSource") == "alphabet-ady-016" for x in data if x.get("id") in TARGETS) else ["ipaSource not set"]
def _d(before, after):
    c = 0
    for b, a in zip(before, after):
        if b == a: continue
        if b.get("id") not in TARGETS: return False, f"unexpected {b.get('id')}", c
        if {k: v for k, v in b.items() if k != "ipaSource"} != {k: v for k, v in a.items() if k != "ipaSource"}:
            return False, f"other field modified on {b.get('id')}", c
        c += 1
    return (c == 7, "ok" if c == 7 else f"expected 7 got {c}", c)
res = safe_write_canonical_json(LEX, owner="gravity-agent", transform=_t, task_id="ADY-111-METADATA-COMPLETE", expected_base_sha256=sha, repo_root=REPO_ROOT, require_git_head=True, validate=_v, verify_diff=_d)
print("PASS", res["shaAfter"][:12], res["changedCount"])
