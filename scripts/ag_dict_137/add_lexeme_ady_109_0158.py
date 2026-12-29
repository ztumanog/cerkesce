#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""AG-DICT-137: public/data/linguistic ADY CSV incelemesinde tek eksik ADY basmaddesi
olarak dogrulanan лъэбгъущ formunu ADY-109-0158 olarak lexemes.json'a ekler.

Kanit:
  - 0.Ady-Ady_AIG.json (AIG 2006): ЛЪЭБГЪУЩ (лъэбгъущэр, лъэбгъущэхэр) кривоногий
  - 30.Ady-Rus_ThreeVolumes.json (Enstitusu 2011): ЛЪЭБГЪУЩ, -щэх / лъэбгъущэ ... Кривоногий
  - 33.Ady-Rus-1960.json (Sigaje 1960): ЛЪЭБГЪУЩ ... кривоногий
  - ady_audit_v23.csv: ADY-109-0011 / ADY-109-0035 (cerkessozluk.com) "Bkz.лъэбгъущ" yonlendirmesi
Idempotent; canonical_safe_writer (lock + SHA guard + atomik yazim) kullanir.
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(REPO / "scripts"))

from canonical_safe_writer import safe_write_canonical_json  # noqa: E402
from ady_ingestion_pipeline import convert_ady_ipa  # noqa: E402

TARGET = REPO / "public" / "data" / "linguistic" / "lexemes.json"
NEW_ID = "ADY-109-0158"
NEW_FORM = "лъэбгъущ"


def build_record() -> dict:
    tr = "çarpık bacaklı, eğri bacaklı"
    en = "bow-legged, bandy-legged"
    ru = "кривоногий, -ая, -ое"
    return {
        "id": NEW_ID,
        "form": NEW_FORM,
        "dialect": "ADY",
        "pos": "adj",
        "partOfSpeech": "adj",
        "ipa": convert_ady_ipa(NEW_FORM),
        "ipaSource": "alphabet-ady-016",
        "concept": "CLUBFOOT",
        "conceptId": "CLUBFOOT",
        "isLemma": True,
        "etymologyType": "inherited",
        "meaning": tr,
        "tr": tr,
        "en": en,
        "ru": ru,
        "translations": {"tr": tr, "en": en, "ru": ru},
        "senses": [
            {
                "tr": tr,
                "en": en,
                "ru": ru,
                "conceptId": "CLUBFOOT",
                "conceptIds": ["CLUBFOOT"],
            }
        ],
        "dialectVariants": {"adyghe": NEW_FORM},
        "sources": ["AIG (2006)", "Enstitüsü (2011)", "Şıgaje (1960)"],
        "notes": (
            "ADY ingestion pipeline (multi_trad): 3 pure-ADY headword attestations. "
            "cerkessozluk.com dış denetiminde ADY-109-0011 ve ADY-109-0035 maddeleri "
            "'Bkz. лъэбгъущ' yönlendirmesi veriyor."
        ),
        "relatedConcepts": [],
        "confidence": "high",
        "attestationTier": "multi_trad",
        "sourceFamilies": ["AC_ENSTITUSU_2011", "AIG_SHIGAJE"],
        "corroboratingSources": ["AIG_2006", "SHIGAJE_1960", "AC_ENSTITUSU_2011"],
        "examples": [
            "ЦӀыф лъэбгъущэр къинкӀэ макӀо.",
            "Ар лъэбгъущэ хъугъэ.",
        ],
        "examplesSource": "30.Ady-Rus_ThreeVolumes.json",
    }


def transform(lexemes: list) -> list:
    if any(x.get("id") == NEW_ID for x in lexemes):
        return lexemes
    if any(x.get("form") == NEW_FORM for x in lexemes):
        raise SystemExit(f"[HATA] form zaten mevcut: {NEW_FORM}")
    # ADY-109 blogunun hemen sonuna ekle (son ADY-109 kaydinin ardina)
    last_idx = max(i for i, x in enumerate(lexemes) if str(x.get("id", "")).startswith("ADY-109-"))
    out = list(lexemes)
    out.insert(last_idx + 1, build_record())
    return out


def validate(lexemes: list) -> list[str]:
    errs: list[str] = []
    ids = [x.get("id") for x in lexemes]
    if len(ids) != len(set(ids)):
        errs.append("Mükerrer id")
    rec = next((x for x in lexemes if x.get("id") == NEW_ID), None)
    if rec is None:
        errs.append(f"{NEW_ID} bulunamadı")
        return errs
    concepts = json.loads(
        (REPO / "public" / "data" / "linguistic" / "concepts.json").read_text(encoding="utf-8")
    )
    cid_set = {c["id"] for c in concepts} if isinstance(concepts, list) else set(concepts.keys())
    if rec["conceptId"] not in cid_set:
        errs.append(f"conceptId registry'de yok: {rec['conceptId']}")
    return errs


def verify_diff(before: list, after: list) -> tuple[bool, str, int]:
    if len(after) != len(before) + 1:
        return False, f"Beklenen +1 kayıt, bulunan +{len(after) - len(before)}", 0
    added = [x for x in after if x not in before]
    removed = [x for x in before if x not in after]
    if len(added) != 1 or removed:
        return False, "Diff tek ekleme değil", 0
    if added[0].get("id") != NEW_ID:
        return False, f"Eklenen id beklenmedik: {added[0].get('id')}", 0
    return True, f"ok: {NEW_ID} eklendi", 1


def main() -> int:
    dry = "--dry-run" in sys.argv
    if dry:
        lexemes = json.loads(TARGET.read_text(encoding="utf-8"))
        if any(x.get("id") == NEW_ID for x in lexemes):
            print("ZATEN MEVCUT", NEW_ID)
            return 0
        new = transform(lexemes)
        print(json.dumps(build_record(), ensure_ascii=False, indent=2))
        print("dry-run: eklenecek kayıt sayısı =", len(new) - len(lexemes))
        return 0
    res = safe_write_canonical_json(
        TARGET,
        owner="ag-dict-137-add-ady-109-0158",
        transform=transform,
        task_id="AG-DICT-137",
        repo_root=REPO,
        validate=validate,
        verify_diff=verify_diff,
    )
    print(json.dumps({k: v for k, v in res.items() if not isinstance(v, (bytes,))}, ensure_ascii=False, indent=2, default=str))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
