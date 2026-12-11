# -*- coding: utf-8 -*-
# 835 adayin uc-kaynak taramasi: Gishev (yerel) -> cerkessozluk (API) -> Amaltus (kabru)
# Cikti: storage/uc_kaynak_835_sonuc.json (aday kuration paketi)
import json, subprocess, sys, time, urllib.request, urllib.parse, re
from datetime import datetime

BASE = r'D:\projeler\Cerkesce'
KAPSANAN = {'пкӀэ','зэхэщэн','губгъуэкъаз','губгъуэкъаргъэ','губгъуэтхьэрыкъуэ','нэс','шыр','лей','дамыгъэ'}

def yuk(p):
    return json.loads(open(p, 'rb').read().decode('utf-8-sig'))

# --- kaynak 1: Gishev (yerel, hizli) ---
gis = yuk(BASE + r'\storage\gishev_analysis.json')
gis_index = {}
for bolum in ('diff_concepts', 'kbd_only', 'ady_only', 'neither_sample'):
    for r in gis.get(bolum) or []:
        for anahtar in (r.get('ady'), r.get('kbd')):
            if isinstance(anahtar, str) and anahtar.strip():
                gis_index.setdefault(anahtar.strip().lower(), []).append({
                    'bolum': bolum, 'ady': r.get('ady'), 'kbd': r.get('kbd'), 'ru': (r.get('ru') or '')[:120]})

# --- kaynak 2: cerkessozluk API ---
def cerkessozluk(q):
    u = 'https://www.cerkessozluk.com/api/search?q=' + urllib.parse.quote(q)
    req = urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0', 'Accept': 'application/json'})
    try:
        with urllib.request.urlopen(req, timeout=15) as r:
            d = json.loads(r.read().decode('utf-8'))
            return d.get('meta', {}).get('total', 0), d.get('data', [])[:3]
    except Exception as e:
        return -1, []

# --- kaynak 3: Amaltus (alt surec) ---
def amaltus(q):
    try:
        s = subprocess.run([sys.executable, BASE + r'\_scripts\Almatus_Sozlukleri_Yedek.py', q, 'kabru', '2'],
                           capture_output=True, text=True, encoding='utf-8', errors='replace', timeout=90)
        c = s.stdout or ''
        if 'bulunamadi' in c or 'не найдено' in c or len(c.strip()) < 100:
            return False, ''
        satir = ''
        for m in re.finditer(r'псалъалъэ[^\n]*\n([^\n]+)', c):
            satir = m.group(1).strip()[:120]; break
        return True, satir
    except Exception:
        return False, ''

kayitlar = yuk(BASE + r'\docs\governance\reports\ady_gap_faz_a_ONERILEN.json')
temiz = [r for r in kayitlar if r['form'] not in KAPSANAN]
print(f'{datetime.now():%H:%M:%S} basladi: {len(temiz)} kayit', flush=True)

sonuc = []
for i, r in enumerate(temiz):
    form = r['form']
    # Gishev
    g = gis_index.get(form.lower())
    # cerkessozluk
    cs_toplam, cs_data = cerkessozluk(form)
    time.sleep(0.5)
    # Amaltus (yalnizca diger ikisi bos ise zaman kazanmak icin? hayir — uc kaynak da dolu olsun)
    am_var, am_satir = amaltus(form)
    sonuc.append({
        'id': r['id'], 'form': form, 'pos': r.get('partOfSpeech'),
        'gishev': g[0] if g else None,
        'cerkessozluk': {'total': cs_toplam, 'ilk': [{'slug': x.get('slug'), 'hw': x.get('headword', {}).get('text'), 'dialect': x.get('dialect')} for x in cs_data]} if cs_toplam > 0 else None,
        'amaltus': {'var': am_var, 'satir': am_satir} if am_var else None,
    })
    if (i + 1) % 25 == 0:
        print(f'{datetime.now():%H:%M:%S} {i+1}/{len(temiz)}', flush=True)
        json.dump(sonuc, open(BASE + r'\storage\uc_kaynak_835_sonuc.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

json.dump(sonuc, open(BASE + r'\storage\uc_kaynak_835_sonuc.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
kanitli = sum(1 for s in sonuc if s['gishev'] or s['cerkessozluk'] or s['amaltus'])
print(f'{datetime.now():%H:%M:%S} BITTI: {len(sonuc)} kayit, kanitli: {kanitli}', flush=True)
