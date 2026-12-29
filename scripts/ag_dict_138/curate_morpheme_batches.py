#!/usr/bin/env python3
"""AG-DICT-138 Package B: Curate base-attested, same-root candidate pools
for CONFIRMED M3 V2 morphemes, then hand off to verify_morpheme_batches.ts
for real TypeScript MorphologyAnalyzer corroboration.
"""

from __future__ import annotations

import json
import re
from pathlib import Path
from typing import Any

REPO_ROOT = Path(r"D:\projeler\Cerkesce")
LING_DIR = REPO_ROOT / "public" / "data" / "linguistic"
OUT_DIR = REPO_ROOT / "output" / "AG_DICT_138"

PALOCHKA_RE = re.compile(r"[ӀӏІ]|(?<=[А-Яа-яЁё])1|1(?=[А-Яа-яЁё])")


def norm_form(s: str) -> str:
    if not s:
        return ""
    s = s.strip().lower()
    s = PALOCHKA_RE.sub("Ӏ", s)
    return s


def tr_meaning(lex: dict[str, Any]) -> str:
    tr = (lex.get("translations") or {}).get("tr")
    if isinstance(tr, str) and tr.strip():
        return tr.strip()
    m = lex.get("meaning")
    if isinstance(m, str) and m.strip():
        return m.strip()
    return ""


def dialect_compatible(derived_d: str, base_d: str, morpheme_scope: str) -> bool:
    if morpheme_scope == "kabardian" and derived_d != "KBD":
        return False
    if morpheme_scope == "adyghe" and derived_d != "ADY":
        return False
    if derived_d == base_d:
        return True
    if base_d == "COMMON" or derived_d == "COMMON":
        return True
    return False


def main() -> None:
    lexes = json.loads((LING_DIR / "lexemes.json").read_text(encoding="utf-8"))
    morphemes = json.loads((LING_DIR / "morphemes_v2.json").read_text(encoding="utf-8"))
    m_by_id = {m["id"]: m for m in morphemes}

    # Verify all target morphemes are CONFIRMED
    target_mids = [
        "M-GA", "M-NSHE2", "M-MY-NEG", "M-SHXUE",
        "M-C1YQ1U", "M-GUEY", "M-GHUAF1E", "M-GHUAY-ADY", "M-GHOSH1U-ADY",
    ]
    for mid in target_mids:
        assert mid in m_by_id, f"Missing morpheme {mid}"
        assert m_by_id[mid]["idStatus"] == "CONFIRMED", f"Non-CONFIRMED morpheme {mid}: {m_by_id[mid]['idStatus']}"

    # Index lexemes by (norm_form, rootId)
    by_form_root: dict[tuple[str, str], list[dict[str, Any]]] = {}
    for l in lexes:
        f = norm_form(l.get("form") or l.get("lemma") or "")
        rid = l.get("rootId")
        if f and rid:
            by_form_root.setdefault((f, rid), []).append(l)

    def find_base(
        cand_bases: list[str],
        derived: dict[str, Any],
        allowed_base_pos: set[str],
        morpheme_scope: str,
    ) -> tuple[dict[str, Any], str] | None:
        rid = derived["rootId"]
        did = derived["id"]
        dd = derived.get("dialect") or ""
        for cb in cand_bases:
            if len(cb) < 2:
                continue
            for b in by_form_root.get((cb, rid), []):
                if b["id"] == did:
                    continue
                if allowed_base_pos and (b.get("pos") or "") not in allowed_base_pos:
                    continue
                bd = b.get("dialect") or ""
                if not dialect_compatible(dd, bd, morpheme_scope):
                    continue
                return b, cb
        return None

    def eligible(l: dict[str, Any]) -> bool:
        if not l.get("rootId"):
            return False
        d = l.get("derivation")
        if isinstance(d, dict) and d.get("morphemeIds"):
            return False
        if isinstance(d, dict) and len(d) > 0:
            # Skip already-populated non-empty derivation to avoid clobbering
            return False
        return True

    def candidate_stems(stem: str) -> list[str]:
        out = [stem]
        if not stem.endswith(("э", "а", "ы", "и", "у", "о")):
            out.append(stem + "э")
            out.append(stem + "ы")
            out.append(stem + "а")
        if stem.endswith("э"):
            out.append(stem[:-1])
            out.append(stem[:-1] + "ы")
        if stem.endswith("ы"):
            out.append(stem[:-1])
            out.append(stem[:-1] + "э")
        if stem.endswith("а"):
            out.append(stem[:-1] + "э")
        if stem.endswith("о"):
            out.append(stem[:-1] + "уэ")
        # Deduplicate preserving order
        seen: set[str] = set()
        res: list[str] = []
        for x in out:
            if x not in seen:
                seen.add(x)
                res.append(x)
        return res

    pools: dict[str, list[dict[str, Any]]] = {mid: [] for mid in target_mids}

    for l in lexes:
        if not eligible(l):
            continue
        f_raw = (l.get("form") or l.get("lemma") or "").strip()
        f = norm_form(f_raw)
        pos = l.get("pos") or ""
        dd = l.get("dialect") or ""
        rid = l["rootId"]
        tr = tr_meaning(l)

        # 1. M-GA (гъэ- causative verb)
        if pos == "verb" and f.startswith("гъэ") and len(f) >= 6:
            rest = f[3:]
            # Avoid noun/other stems; require verb base ending in -н / same root
            if rest.endswith("н"):
                hit = find_base([rest], l, {"verb"}, "both")
                if hit:
                    b, cb = hit
                    pools["M-GA"].append({
                        "lexemeId": l["id"],
                        "form": f_raw,
                        "dialect": dd,
                        "pos": pos,
                        "rootId": rid,
                        "wordFamilyId": l.get("wordFamilyId") or "",
                        "meaningTr": tr,
                        "morphemeId": "M-GA",
                        "rule": "prefix_causative",
                        "affixForm": "гъэ-",
                        "structure": f"гъэ- + [{cb}]",
                        "baseLexemeId": b["id"],
                        "baseForm": b.get("form") or b.get("lemma") or "",
                        "basePos": b.get("pos") or "",
                        "baseDialect": b.get("dialect") or "",
                        "baseMeaningTr": tr_meaning(b),
                        "expectedEngineToken": "гъэ",
                    })

        # 2. M-NSHE2 (-ншэ / -нчъэ / -нчъ privative/caritive)
        if pos in ("adj", "adv"):
            for sfx in ("ншэ", "нчъэ", "нчъ"):
                if f.endswith(sfx) and len(f) > len(sfx) + 1:
                    if sfx == "ншэ" and dd == "ADY":
                        continue
                    if sfx in ("нчъэ", "нчъ") and dd == "KBD":
                        continue
                    stem = f[: -len(sfx)]
                    hit = find_base(candidate_stems(stem), l, {"noun", "adj", "verb"}, "both")
                    if hit:
                        b, cb = hit
                        pools["M-NSHE2"].append({
                            "lexemeId": l["id"],
                            "form": f_raw,
                            "dialect": dd,
                            "pos": pos,
                            "rootId": rid,
                            "wordFamilyId": l.get("wordFamilyId") or "",
                            "meaningTr": tr,
                            "morphemeId": "M-NSHE2",
                            "rule": "suffix_privative",
                            "affixForm": f"-{sfx}",
                            "structure": f"[{cb}] + -{sfx}",
                            "baseLexemeId": b["id"],
                            "baseForm": b.get("form") or b.get("lemma") or "",
                            "basePos": b.get("pos") or "",
                            "baseDialect": b.get("dialect") or "",
                            "baseMeaningTr": tr_meaning(b),
                            "expectedEngineToken": sfx,
                        })
                        break

        # 3. M-MY-NEG (мы- negation prefix on adj/adv)
        if pos in ("adj", "adv") and f.startswith("мы") and len(f) >= 5:
            rest = f[2:]
            hit = find_base([rest], l, {"adj", "adv", "verb", "noun"}, "both")
            if hit:
                b, cb = hit
                pools["M-MY-NEG"].append({
                    "lexemeId": l["id"],
                    "form": f_raw,
                    "dialect": dd,
                    "pos": pos,
                    "rootId": rid,
                    "wordFamilyId": l.get("wordFamilyId") or "",
                    "meaningTr": tr,
                    "morphemeId": "M-MY-NEG",
                    "rule": "prefix_negative",
                    "affixForm": "мы-",
                    "structure": f"мы- + [{cb}]",
                    "baseLexemeId": b["id"],
                    "baseForm": b.get("form") or b.get("lemma") or "",
                    "basePos": b.get("pos") or "",
                    "baseDialect": b.get("dialect") or "",
                    "baseMeaningTr": tr_meaning(b),
                    "expectedEngineToken": "мы",
                })

        # 4. M-SHXUE (-шхуэ / -ышхуэ / -шхо / -ышхо augmentative)
        if pos in ("noun", "adj"):
            for sfx in ("ышхуэ", "шхуэ", "ышхо", "шхо"):
                if f.endswith(sfx) and len(f) > len(sfx) + 1:
                    if "шхуэ" in sfx and dd == "ADY":
                        continue
                    if "шхо" in sfx and dd == "KBD":
                        continue
                    stem = f[: -len(sfx)]
                    hit = find_base(candidate_stems(stem), l, {"noun", "adj"}, "both")
                    if hit:
                        b, cb = hit
                        pools["M-SHXUE"].append({
                            "lexemeId": l["id"],
                            "form": f_raw,
                            "dialect": dd,
                            "pos": pos,
                            "rootId": rid,
                            "wordFamilyId": l.get("wordFamilyId") or "",
                            "meaningTr": tr,
                            "morphemeId": "M-SHXUE",
                            "rule": "suffix_augmentative",
                            "affixForm": f"-{sfx}",
                            "structure": f"[{cb}] + -{sfx}",
                            "baseLexemeId": b["id"],
                            "baseForm": b.get("form") or b.get("lemma") or "",
                            "basePos": b.get("pos") or "",
                            "baseDialect": b.get("dialect") or "",
                            "baseMeaningTr": tr_meaning(b),
                            "expectedEngineToken": sfx,
                        })
                        break

        # 5. M-C1YQ1U (-цӀыкӀу diminutive)
        if pos in ("noun", "adj") and f.endswith("цӀыкӀу") and len(f) > 7:
            stem = f[:-6]
            hit = find_base(candidate_stems(stem), l, {"noun", "adj"}, "both")
            if hit:
                b, cb = hit
                pools["M-C1YQ1U"].append({
                    "lexemeId": l["id"],
                    "form": f_raw,
                    "dialect": dd,
                    "pos": pos,
                    "rootId": rid,
                    "wordFamilyId": l.get("wordFamilyId") or "",
                    "meaningTr": tr,
                    "morphemeId": "M-C1YQ1U",
                    "rule": "suffix_diminutive",
                    "affixForm": "-цӀыкӀу",
                    "structure": f"[{cb}] + -цӀыкӀу",
                    "baseLexemeId": b["id"],
                    "baseForm": b.get("form") or b.get("lemma") or "",
                    "basePos": b.get("pos") or "",
                    "baseDialect": b.get("dialect") or "",
                    "baseMeaningTr": tr_meaning(b),
                    "expectedEngineToken": "цӀыкӀу",
                })

        # 6. M-GUEY (-гъуей KBD difficulty)
        if dd == "KBD" and f.endswith("гъуей") and len(f) > 6:
            stem = f[:-5]
            cands = candidate_stems(stem) + [stem + "н", stem + "эн"]
            hit = find_base(cands, l, {"verb", "adj", "noun"}, "kabardian")
            if hit:
                b, cb = hit
                pools["M-GUEY"].append({
                    "lexemeId": l["id"],
                    "form": f_raw,
                    "dialect": dd,
                    "pos": pos,
                    "rootId": rid,
                    "wordFamilyId": l.get("wordFamilyId") or "",
                    "meaningTr": tr,
                    "morphemeId": "M-GUEY",
                    "rule": "suffix_difficulty",
                    "affixForm": "-гъуей",
                    "structure": f"[{cb}] + -гъуей",
                    "baseLexemeId": b["id"],
                    "baseForm": b.get("form") or b.get("lemma") or "",
                    "basePos": b.get("pos") or "",
                    "baseDialect": b.get("dialect") or "",
                    "baseMeaningTr": tr_meaning(b),
                    "expectedEngineToken": "гъуей",
                })

        # 7. M-GHUAF1E (-гъуафӀэ KBD ease)
        if dd == "KBD" and f.endswith("гъуафӀэ") and len(f) > 8:
            stem = f[:-7]
            cands = candidate_stems(stem) + [stem + "н", stem + "эн"]
            hit = find_base(cands, l, {"verb", "adj", "noun"}, "kabardian")
            if hit:
                b, cb = hit
                pools["M-GHUAF1E"].append({
                    "lexemeId": l["id"],
                    "form": f_raw,
                    "dialect": dd,
                    "pos": pos,
                    "rootId": rid,
                    "wordFamilyId": l.get("wordFamilyId") or "",
                    "meaningTr": tr,
                    "morphemeId": "M-GHUAF1E",
                    "rule": "suffix_ease",
                    "affixForm": "-гъуафӀэ",
                    "structure": f"[{cb}] + -гъуафӀэ",
                    "baseLexemeId": b["id"],
                    "baseForm": b.get("form") or b.get("lemma") or "",
                    "basePos": b.get("pos") or "",
                    "baseDialect": b.get("dialect") or "",
                    "baseMeaningTr": tr_meaning(b),
                    "expectedEngineToken": "гъуафӀэ",
                })

        # 8. M-GHUAY-ADY (-гъуай ADY difficulty)
        if dd == "ADY" and f.endswith("гъуай") and len(f) > 6:
            stem = f[:-5]
            cands = candidate_stems(stem) + [stem + "н", stem + "эн"]
            hit = find_base(cands, l, {"verb", "adj", "noun"}, "adyghe")
            if hit:
                b, cb = hit
                pools["M-GHUAY-ADY"].append({
                    "lexemeId": l["id"],
                    "form": f_raw,
                    "dialect": dd,
                    "pos": pos,
                    "rootId": rid,
                    "wordFamilyId": l.get("wordFamilyId") or "",
                    "meaningTr": tr,
                    "morphemeId": "M-GHUAY-ADY",
                    "rule": "suffix_difficulty_ady",
                    "affixForm": "-гъуай",
                    "structure": f"[{cb}] + -гъуай",
                    "baseLexemeId": b["id"],
                    "baseForm": b.get("form") or b.get("lemma") or "",
                    "basePos": b.get("pos") or "",
                    "baseDialect": b.get("dialect") or "",
                    "baseMeaningTr": tr_meaning(b),
                    "expectedEngineToken": "гъуай",
                })

        # 9. M-GHOSH1U-ADY (-гъошӀу ADY ease)
        if dd == "ADY" and f.endswith("гъошӀу") and len(f) > 7:
            stem = f[:-6]
            cands = candidate_stems(stem) + [stem + "н", stem + "эн"]
            hit = find_base(cands, l, {"verb", "adj", "noun"}, "adyghe")
            if hit:
                b, cb = hit
                pools["M-GHOSH1U-ADY"].append({
                    "lexemeId": l["id"],
                    "form": f_raw,
                    "dialect": dd,
                    "pos": pos,
                    "rootId": rid,
                    "wordFamilyId": l.get("wordFamilyId") or "",
                    "meaningTr": tr,
                    "morphemeId": "M-GHOSH1U-ADY",
                    "rule": "suffix_ease_ady",
                    "affixForm": "-гъошӀу",
                    "structure": f"[{cb}] + -гъошӀу",
                    "baseLexemeId": b["id"],
                    "baseForm": b.get("form") or b.get("lemma") or "",
                    "basePos": b.get("pos") or "",
                    "baseDialect": b.get("dialect") or "",
                    "baseMeaningTr": tr_meaning(b),
                    "expectedEngineToken": "гъошӀу",
                })

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    pool_path = OUT_DIR / "candidate_pool_raw.json"
    pool_path.write_text(json.dumps(pools, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    print("Candidate pool counts (base-attested, same-root, dialect-compatible, no existing derivation):")
    total = 0
    for mid in target_mids:
        n = len(pools[mid])
        total += n
        print(f"  {mid:15s}: {n}")
    print(f"  TOTAL          : {total}")
    print(f"Saved: {pool_path}")


if __name__ == "__main__":
    main()
