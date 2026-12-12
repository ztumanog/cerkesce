# CS_213 Tek-Kanıt Kürasyon Raporu

**Tarih:** 2026-12-12
**Görev:** 835 havuzundaki tek-kanıtlı kayıtlara ikinci bağımsız kanıt bulma (salt-okunur)
**Sonuç niteliği:** Görev yürütülürken kapsamın kökten değiştiği tespit edildi — aşağıda hem orijinal analiz hem doğrulama bulguları.

---

## 0. Kapsam Değişikliği: 835 Zaten Uygulanmış

Tarama sırasında tespit: **826 kaydın tamamı lexemes.json'da mevcut** (kendi ID'leriyle: L-GUZEVAK1UE, L-MELSHXEZE...). FAZ_A_835_CAKISMA.md raporundaki "uygulama yok" hükmünden sonra paralel oturum külliyat genişletmesini uygulamış. Kayıtlar zengin (kök, türetme, örnek, çeviri): 826/826 conceptId dolu, 798/826 tr dolu, 826 pos dolu.

Bu nedenle "ikinci kanıt bulma" yerine **uygulanmış kayıtların bağımsız kanıtla doğrulanması** yapıldı.

## 1. Tek-Kanıt Kümesi (Filtreli Yeniden Ölçüm)

Ham taramanın 272 "tek kanıt"ı, alt-dizgi tuzağı ve palochka normalizasyonuyla yeniden filtrelendi:

- **Gerçek tek-kanıt: 264** (230 yalnız-Amaltus + 34 yalnız-cerkessozluk)
- 22 kayıtta cerkessozluk "kanıtı" alt-dizgi yanlış-pozitifi çıktı (gerçekte kanıtsız)
- Tümü uygulanmış kayıtlar olduğundan akıbetleri kanıt aramaktan → **atama doğrulamasına** dönüştü

## 2. Türkçe-Türkçe Anlam Doğrulaması (59 cerkessozluk kanıtlı)

db.tr ↔ cerkessozluk tanımı kelime-örtüşmesi + elle gözden geçirme:

| Sonuç | Adet | Not |
|---|---:|---|
| Anlamsal tutarlı (birebir veya parafraz) | 57 | 'iki kereliğine'/'iki kez', 'ne çare!'/'çaresi yok' gibi |
| **GERÇEK BAYRAK** | **2** | aşağıda |

### Bayrak 1: егъэкӀын (L-APAZHEV-P1-022)
- DB: `GROW` 'büyütmek, yetiştirmek; yakıştır...'
- cerkessozluk: **'dayamak, yaslamak'**
- KBD егъэкӀын = екӀын'in kausatifi (yaslamak) olabilir — GROW ataması şüpheli, sözlük teyidi gerekli

### Bayrak 2: ныбэрылъ (L-APAZHEV-G9-20)
- DB: `RESPECT` 'saygıdeğer kimse; kalıcı nimet'
- cerkessozluk: **'besleyici, doyurucu'** (nourishing)
- Farklı anlamlar — polisemi veya yanlış atama; Amaltus teyidi önerilir

## 3. tr'siz 28 Kayıt

Hepsi `L-BRATOV-*` kuş adları (FRANCOLIN, CHUKAR, STOCK_DOVE...) — tr'leri kavram etiketlerinden türetilebilir (Bratov kaynaklı; ikinci kanıt Bratov'un kendisi).

## 4. Yan Bulgular (aynı turda)

1. **пыгъэхьэн çözüldü (DB doğru):** Wiktionary kanıtıyla köк хь = 'başlatmak/gönül kazanmak' (пыхьэн II kausatifi); Huvaj'ın bulaştırmak altında birleştirmesi yanlış eşanlam. DB'deki INITIATE ataması doğru.
2. **пщӀ/пкӀ lehçe karşılıklılığı denetimi:** 4 çift doğru yakalanmış; 2 varyant şüpheli (зэкӀэрыгъэпчӀэн ve зэгъэпчӀын — Huvaj'da пкӀ), 1 varyant eksik (зэпыгъэпщӀэн), 1 tr bozuk (зэгъэпщӀын tr='sculpt').
3. **гъэпкӀэн homonimi:** hem JUMP kausatifi (KBD) hem GLUE ailesinin Batı biçimi — 104 dialect_variant çarpışma sınıfının kanıtlı örneği.
4. CS_59 paketi bu nedenle **yeni-kelime paketi değil** — mevcut kayıtlar için kanıt/zenginleştirme paketi olarak yeniden çerçevelendirilmeli.

## 5. Hüküm Tablosu (özet)

| Küme | Adet | Hüküm |
|---|---:|---|
| Tek-kanıt → zaten uygulanmış | 264 | UYGULANMIŞ — kanıt doğrulamasına dönüştü |
| Türkçe doğrulamada tutarlı | 57 | DOĞRULANDI |
| Türkçe doğrulamada bayrak | 2 | İNCELEME (егъэкӀын, ныбэрылъ) |
| tr'siz (Bratov kuşları) | 28 | TR TAMAMLAMA adayı (kavram etiketinden) |
| Rusça-kanıt sapma bayrakları | 254 | GÜRÜLTÜ — Rusça↔Türkçe örtüşmesi tasarım gereği sıfır; geçersiz sinyal |

---
*Salt-okunur çalışma: hiçbir veri dosyasına yazılmadı. Artefaktlar: `storage/tek_kanit_filtreli.json`, `storage/cs_tam_eslesen_sayfa.json`, `storage/dialect_variant_104.json`.*
