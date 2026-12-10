# -*- coding: utf-8 -*-
# EN/RU/AR Concept Enrichment v1 (2026-12-11, BACKLOG sira: mimar "EN/RU/AR Concept Enrichment")
# Kaynak A (birincil): lexeme konsensusu — bir kavramin tum lexeme'leri ayni en/ru/ar
#   degerini tasiyorsa o deger kavram etiketi olur (kalite filtreleriyle).
# Kaynak B (ikincil): concept-words.json guvenli cw.en adaylari (kritik cakisma
#   disindakiler; CONCEPT_WORDS_CONFLICT_REPORT.md).
# Filtreler: <=60 karakter; 'causative'/'каузатив' oneki degil; en alaninda Kiril yok.
# Yazim protokolu: compact atomik (.bak yedegi + .tmp + os.replace).
# Not: tekrar calistirilabilir (idempotent) — sadece eksik alanlari doldurur.
import json, os, shutil, re
from collections import defaultdict
from datetime import datetime

BASE = r'D:\projeler\Cerkesce'
def yuk(p):
    return json.loads(open(p, 'rb').read().decode('utf-8-sig'))

lex = yuk(BASE + r'\public\data\linguistic\lexemes.json')
con = yuk(BASE + r'\public\data\linguistic\concepts.json')
cw = yuk(BASE + r'\public\data\linguistic\concept-words.json')
rows = yuk(BASE + r'\docs\governance\status\concept_words_conflict_data.json')
kritik = set(r['id'] for r in rows if r['kat'] == 'kritik')

deer = defaultdict(lambda: {'en': defaultdict(int), 'ru': defaultdict(int), 'ar': defaultdict(int)})
for l in lex:
    cid = l.get('conceptId')
    if not cid:
        continue
    for alan in ('en', 'ru', 'ar'):
        v = l.get(alan)
        if isinstance(v, str) and v.strip():
            deer[cid][alan][v.strip()] += 1

KIRIL = re.compile(r'[Ѐ-ӿ]')
def temiz(alan, v):
    if len(v) > 60:
        return False
    if v.lower().startswith(('causative', 'каузатив')):
        return False
    if alan == 'en' and KIRIL.search(v):
        return False
    return True

konsensus = {}
for cid, alanlar in deer.items():
    e = {}
    for alan in ('en', 'ru', 'ar'):
        m = alanlar[alan]
        if len(m) == 1:
            v = list(m.keys())[0]
            if temiz(alan, v):
                e[alan] = v
    if e:
        konsensus[cid] = e

cw_aday = {}
for k, v in cw.items():
    if not isinstance(v, dict):
        continue
    en = str(v.get('en', '')).strip()
    if not en or k in kritik:
        continue
    cw_aday[k] = en

con_by = {r['id']: r for r in con}
eklenen = {'en': 0, 'ru': 0, 'ar': 0}
cw_kullanilan = 0
for cid, r in con_by.items():
    k = konsensus.get(cid, {})
    for alan in ('en', 'ru', 'ar'):
        if alan not in r and alan in k:
            r[alan] = k[alan]
            eklenen[alan] += 1
    if 'en' not in r and cid in cw_aday:
        r['en'] = cw_aday[cid]
        eklenen['en'] += 1
        cw_kullanilan += 1

print('konsensus aday kavram:', len(konsensus), '| cw guvenli aday:', len(cw_aday))
print('eklenen:', eklenen, '(cw kaynakli:', cw_kullanilan, ')')
uclu = sum(1 for r in con_by.values() if all(a in r for a in ('en', 'ru', 'ar')))
print('uc dil de dolu kavram:', uclu, '/', len(con_by))

p = BASE + r'\public\data\linguistic\concepts.json'
stamp = datetime.now().strftime('%Y%m%d-%H%M%S')
shutil.copy2(p, p + '.bak_' + stamp)
tmp = p + '.tmp'
with open(tmp, 'w', encoding='utf-8', newline='\n') as f:
    json.dump(con, f, ensure_ascii=False, separators=(',', ':'))
os.replace(tmp, p)
print('concepts.json compact atomik yazildi:', len(con), 'kayit')
