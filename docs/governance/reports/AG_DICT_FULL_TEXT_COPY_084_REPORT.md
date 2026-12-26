# AG-DICT-FULL-TEXT-COPY-084 — Tam Metin Kopyalama Raporu

**Tarih:** 2026-12-26  
**Commit:** `d2fee969c5ddd029a3d06f6ff2f5bd854286456a` (parent: `2fc8d82d3340804e3ae9af834ae57b4df725f31d`)

## 1. Kapsam ve Tasarım

`KelimeDetayDrawer` alt çubuğundaki **Kopyala** düğmesi yalnızca `<kelime> — <anlam>` kopyalıyordu. Yeni `src/lib/dictionary/fullTextCopy.ts` modülüyle hem çekmece hem de `/lexeme/[id]` sayfasına (`Tümünü Kopyala`) tam metin kopyalama eklendi.

## 2. Kopyalanan Bölüm Sırası (`formatLexemeFullText`)

1. **Sözcük ve Lehçe:** Başlık sözcük, kanonik lehçe (`Batı (ADY)` / `Doğu (KBD)` / `Ortak (COMMON)`) ve varsa ADY/KBD diyalekt karşılıkları.
2. **Sözcük Türü ve Telaffuz:** POS, IPA (+ kaynak etiketi), transliterasyon (varsa).
3. **Dört Dilli Karşılıklar:** `TR`, `EN`, `RU`, `AR` (eksik olanlar `"Karşılık henüz doğrulanmadı"`; **sıfır TR fallback**).
4. **Anlam ve Kavram:** Benzersiz anlam listesi (kesintisiz), literal anlam, kavram adı/ID, üst/alt kavramlar, CEFR düzeyi (varsa).
5. **Morfoloji:** Kök, WordFamily ve yüklü üyeler, türetim bileşenleri/notu, isim çekimi ve fiil çekimi (kapalı akordeonlardaki mevcut veriler dahil).
6. **Kullanım Örnekleri:** Çerkesçe cümleler, Türkçe çevirileri ve kaynak referansları (mükerrer temizlenmiş, kesintisiz).
7. **Kaynaklar:** Tekilleştirilmiş sözlük adları, yazar, yalnızca geçerli yayın yılları (`0000` hariç), lehçe.
8. **Gerçek Sözlük Bağlantısı:** `resolveVerifiedShareUrl` ile doğrulanmış `https://acikmektep.com/lexeme/<id>` bağlantısı (doğrulanamazsa eklenmez).

## 3. Güvenlik, Unicode ve Yedekleme

- Kiril (`а-яА-ЯёЁӀӏ`) ve Arapça (`عين الماء، الينبوع/ البئر`) karakterleri bozulmadan korunur.
- Tüm HTML etiketleri ve entity'ler `cleanHtml` ile temizlenir.
- `copyTextWithFallback`: `navigator.clipboard.writeText` → `document.execCommand('copy')` → manuel salt-okunur `<textarea>` (`aria-label="Manuel kopyalama metni"`).
- Başarılı işlemde toast: **`Tüm sözlük bilgileri kopyalandı`**.
- `Dinle` ve `Paylaş` düğmeleri etkilenmedi.

## 4. Etkilenen Dosyalar

- `src/lib/dictionary/fullTextCopy.ts` (yeni)
- `app/api/search/route.ts` (tam arama çıktısında `examples`, `derivation`, `conceptLabelTr`; `suggest=1` değiştirilmedi)
- `src/components/dictionary/KelimeKarti.tsx`
- `src/components/dictionary/SozlukEkrani.tsx`
- `src/components/dictionary/KelimeDetayDrawer.tsx`
- `app/lexeme/[id]/LexemeDetailClient.tsx`

## 5. Canlı Tarayıcı Gözlemi (`http://127.0.0.1:3099`)

- `псынэ` çekmecesinde **Kopyala** tıklandı → düğme `Kopyalandı` durumuna geçti ve **`Tüm sözlük bilgileri kopyalandı`** bildirimi görüntülendi; manuel fallback açılmadı (`textareaCount: 0`).
- İzole tarayıcı sandbox'ı `clipboard.readText()` ve `Control+v` desteklemediğinden pano içeriği metin olarak birim testlerinde (`shareCopy084.test.ts`, 14/14 PASS) doğrulandı.
