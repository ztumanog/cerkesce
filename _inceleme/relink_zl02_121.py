# -*- coding: utf-8 -*-
# TASK-ZL-02: Zero-Lexeme Relink Uygulama Betigi (121 approved kayit)
# Mimar karari (2026-12-11): RELINK_APPROVED = 121 (birebir tr eslesmesi,
#   ambiguous_tr = 0). Hariç: 59 LABEL_REVIEW, 2 MANUAL_REVIEW, 612 REMOVE_CAND.
# Islem: 0-lexeme kaynak kavram X, etiketi Y kavramindaki lexeme'in tr'siyle
#   birebir eslesiyo -> X kaynagi concept-tr'den kaldirilir,
#   concept_mapping[X] = Y iz birakilir (historical rename trail).
#   concepts.json'a dokunulmaz (X zaten SSOT katalogda degil).
# Guvenlik: RED guard (kosullar degismisse cik), SKIP (idempotent),
#   .bak yedegi, .tmp + os.replace atomik compact yazim, validate:data.
import json, os, shutil, sys
from collections import defaultdict
from datetime import datetime

BASE = r'D:\projeler\Cerkesce'
P_CTR = BASE + r'\public\data\linguistic\concept-tr.json'
P_MAP = BASE + r'\public\data\linguistic\concept_mapping.json'
P_LEX = BASE + r'\public\data\linguistic\lexemes.json'
P_ANALIZ = BASE + r'\storage\_zero_lexeme_relink_analizi.json'

def yuk(p):
    return json.loads(open(p, 'rb').read().decode('utf-8-sig'))

def yaz_compact(p, veri):
    stamp = datetime.now().strftime('%Y%m%d-%H%M%S')
    shutil.copy2(p, p + '.bak_' + stamp)
    tmp = p + '.tmp'
    with open(tmp, 'w', encoding='utf-8', newline='\n') as f:
        json.dump(veri, f, ensure_ascii=False, separators=(',', ':'))
    os.replace(tmp, p)

analiz = yuk(P_ANALIZ)
onayli = [r for r in analiz if r['confidence'] == 'medium']
print('onayli (medium/birebir) kayit:', len(onayli))
if len(onayli) != 121:
    print('RED: beklenen 121, bulunan', len(onayli), '- analiz guncellenmis olabilir, dur.')
    sys.exit(1)

ctr = yuk(P_CTR)
mp = yuk(P_MAP)
lex = yuk(P_LEX)

# tr -> hedef conceptId kumesi (birebir, hassas)
tam = defaultdict(set)
for l in lex:
    t = l.get('tr')
    if isinstance(t, str) and t.strip():
        tam[t.strip()].add(l.get('conceptId'))

# lexeme conceptId -> var mi (kaynagin gercekten 0-lexeme oldugunu dogrula)
kaynak_kullanim = defaultdict(int)
for l in lex:
    if l.get('conceptId'):
        kaynak_kullanim[l['conceptId']] += 1

uygulanan = atlanan = hata = 0
for r in onayli:
    src = r['source']; label = str(r.get('label', '')).strip()
    # RED guard'lar
    if kaynak_kullanim.get(src, 0) > 0:
        print(f'RED: {src} artik 0-lexeme degil ({kaynak_kullanim[src]} kayit) — atlandi')
        hata += 1
        continue
    hedefler = {c for c in tam.get(label, set()) if c}
    if len(hedefler) != 1:
        print(f'RED: {src} etiketi artik tek hedefe dusmuyor ({hedefler}) — atlandi')
        hata += 1
        continue
    hedef = next(iter(hedefler))
    if hedef == src:
        print(f'RED: {src} kendine eslesiyor — atlandi')
        hata += 1
        continue
    # SKIP (idempotent): kaynak zaten yok VE mapping zaten hedefte
    if src not in ctr and mp.get(src) == hedef:
        atlanan += 1
        continue
    # Uygula
    ctr.pop(src, None)
    mp[src] = hedef
    uygulanan += 1

print(f'uygulanan: {uygulanan} | atlanan (zaten uygulanan): {atlanan} | RED: {hata}')
if uygulanan > 0:
    yaz_compact(P_CTR, ctr)
    yaz_compact(P_MAP, mp)
    print('concept-tr.json ve concept_mapping.json compact atomik yazildi.')
else:
    print('yazma yok (idempotent kosul).')
