# 835 Aday — Üç Kaynak Tarama Raporu

**Tarih:** 2026-12-11 (gece)
**Kapsam:** `ady_gap_faz_a_ONERILEN.json` içindeki 835 yeni-kelime adayından 826'sı (9'u önceki analizde elenmişti)
**Yöntem:** Her form üç kaynakta sorgulandı — Gishev (yerel `storage/gishev_analysis.json`) → cerkessozluk.com (`/api/search`, 0,5 sn aralık) → Amaltus kabru (tip 2)
**Artefaktlar:** `storage/uc_kaynak_835_sonuc.json` (ham) · `storage/uc_kaynak_835_paket.json` (kanıt-sıralı paket)

---

## Sonuç Dağılımı

| Kanıt seviyesi | Adet | Oran | Önerilen akıbet |
|---|---:|---:|---|
| **Üçlü kanıt** | 3 | %0,4 | Doğrudan uygulama adayı (anlam + IPA + slug mevcut) |
| **İkili kanıt** | 44 | %5,3 | Güçlü aday — tek tur elle teyit |
| **Tek kanıt** | 272 | %33 | Kürasyon kuyruğu (kaynağa göre öncelik: cerkessozluk > Amaltus > Gishev) |
| **Kanıtsız** | 507 | %61 | **ASKIYA AL** — üç sözlükte de yok; OCR bozulması veya aşırı nadir |

## Üçlü Kanıt Kayıtları

| Form | cerkessozluk | Amaltus kanıtı |
|---|---|---|
| шхэн | slug=shkhen | клеить, склеить (yapıştırmak) |
| шу | slug=shu-i | междом. см. ыш (ünlem) |

## Gözlem

1. **%61 kanıtsızlık** bu listeyi doğrulama-kritik yapıyor: toplu uygulama YANLIŞ olurdu (mimarın "uygulama yok, önce dedupe + cross-check" hükmü doğru çıktı).
2. Tek-kanıt kümesinin çoğunluğu yalnız Gishev'de bulunuyor → bunlar **Gishev'in kendi girdilerinden** gelmiş olabilir; kaynak eşleşmesi kürasyonda belirleyici olacak.
3. cerkessozluk bulunanlarda (Slug + headword + lehçe) sayfa çekimiyle IPA + POS + standart Türkçe tanım alınabilir (`cerkessozluk_tara.py`) — kanıtlı 319 kaydın kürasyonunu hızlandırır.

## Önerilen Sıra

1. **3 üçlü + 44 ikili (47 kayıt)** → cerkessozluk sayfaları çekilip (IPA/POS/tanım) tam kayıt adayına dönüştürülür; mimar onayıyla uygulanır
2. **272 tek-kanıt** → kaynağına göre alt kümeler; Gishev-kökenliler Gishev ru gloss'larıyla
3. **507 kanıtsız** → dondurulmuş tutulur; OCR normalizasyon dalgası (Latin 1→Ӏ, ї→ӏ desenleri) sonrası yeniden taranır — bir kısmı normalize edilince bulunabilir

---
*Betik: `_inceleme/tara835_uc_kaynak.py` (yeniden üretilebilir; ~40 dk, üç kaynak nazik hızda).*
