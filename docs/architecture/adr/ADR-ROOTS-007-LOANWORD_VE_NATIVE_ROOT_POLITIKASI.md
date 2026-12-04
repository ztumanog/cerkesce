# ADR-ROOTS-007: Sürdürülebilir `rootId` Politikası (Native vs `R-LOAN-*` vs `unknown`)

**Durum:** ACCEPTED (Politika Kararı — Fazlı Geçiş)  
**Tarih:** 2026-12-03  
**Kategori:** Linguistic Data Architecture & Governance  
**Karar Veren:** Baş Mimar (Küratör geri bildirimi ile revize)  
**İlgili Belgeler:** [ADR-ROOTS-002](file:///d:/projeler/Cerkesce/docs/architecture/adr/ADR-ROOTS-002-WF_UYELIK_SEMANTIGI.md), [ADR-ROOTS-006](file:///d:/projeler/Cerkesce/docs/architecture/adr/ADR-ROOTS-006-WIKI_KALINTISI_TEMIZLIGI.md)

---

## 1. Bağlam ve Neden Politika Değiştirildi?

Önceki yaklaşımda `loanword → rootId boş` bırakılması seçeneklerden biriydi. Ancak ~41.800+ lexeme ölçeğinde (`HEAD 663ad42` itibarıyla `41.846` lexeme, `3.889` root):

- `loanword → root boş`,
- `native → root boş`,
- `unknown → root boş`

şeklinde üç farklı durumun aynı **`rootId boş`** kovasında toplanması uzun vadede yönetilemez hale gelir. Aylar sonra yönetişim raporlarında `rootId boş = N` görüldüğünde bunun kaçının loanword, kaçının gerçekten eksik yerli kök, kaçının inceleme bekleyen kayıt olduğu ayrıştırılamaz ve kayıtların **sıfırdan tek tek yeniden incelenmesi** gerekir.

---

## 2. Mimari Karar

Uzun vadede sürdürülebilir ayrım şu 3 kurala oturtulmuştur:

| `etymologyType` / Durum | `rootId` Politikası | Açıklama |
|---|---|---|
| `native` / `derived` / `compound` | **Yerli kanonik kök zorunlu** | Mevcut köke bağlanır (Grup A) veya kanıtlı yeni yerli kök açılır (Grup B) |
| `loanword` / `borrowed` | **Özel loan kök (`R-LOAN-*`)** | Ödünçleme havuzunda izlenir; `native` boş kuyruğunu kirletmez |
| `unknown` | **Boş olabilir** | `rootId boş` artık yalnızca *"inceleme bekleyen"* anlamına gelir |

### Sorgu & Yönetişim Faydası

- **Gerçek Eksik Yerli Kök İş Kuyruğu:**
  ```text
  rootId boş AND etymologyType != "loanword" AND etymologyType != "borrowed"
  ```
- **Ayrı Loanword Havuzu Raporu:**
  ```text
  rootId.startsWith("R-LOAN-")
  ```
- Bu sayede `rootId boş` metriği *"loanword olduğu için boş"* gürültüsünden arınarak doğrudan inceleme/kapsama kuyruğunu gösterir.

---

## 3. Mevcut Repo Gerçeği (`HEAD 663ad42` Doğrulaması)

Mimar gözleminde tespit edilen *"loan politikası yarım kalmış"* durumu mevcut repo verisiyle de uyumludur:

- Sistemde hâlihazırda **4 adet** `R-LOAN-*` kökü ve bunlara bağlı **4** lexeme bulunmaktadır:
  - `R-LOAN-HONOR`
  - `R-LOAN-GOAL`
  - `R-LOAN-DELEGATION`
  - `R-LOAN-STEEL`
- Buna karşın `etymologyType == "loanword"` olan toplam `6.092` kaydın **`2.515`** tanesinde `rootId` boştur (ek olarak aktif küme dışı `etymologyType == "unknown"` kayıt sayısı `0`).
- Güncel yerli eksik kuyruğu (`rootId` boş + `loanword` olmayan): **`1.439`** (`Adım 58` sonrası `1.489 → 1.439`; `Adım 60` önizlemesi onaylanırsa `1.389`).

---

## 4. Fazlı Geçiş Planı (Toplu Gece Yarısı Dönüşümü Yok)

Mevcut veriyi bir gecede topluca dönüştürmek yerine kademeli geçiş uygulanır ve öncelik sırası (özellikle `1.439` yerli boş kuyruğu) bozulmaz:

1. **Faz 1 — Yeni Kayıt Standardı:** Yeni eklenen / kürate edilen `loanword` ve `borrowed` kayıtlar `R-LOAN-*` alır; `loanword = root boş` alışkanlığı büyütülmez.
2. **Faz 2 — Envanter & Raporlama:** Mevcut `rootId` boş `loanword` kayıtları ayrı yönetişim raporunda izlenir.
3. **Faz 3 — Tematik / Köken Gruplaması:** Aynı kökten veya aynı alandan gelen alıntılar gruplanır (ör. dinî terimler: *Kur'an*, *İmam*, *Hilafet*, *Müezzin* vb.).

---

## 5. Uygulama Evrimi ve Canlı Envanter (2026-12-04, P2–P3, T1 & Adım 70–80 Sonrası)

Faz 2 Adım 70–80 yürütmesi sırasında tekil alıntılar için yapay kelime-başı kök patlamasını önlemek amacıyla üç rafine kural devreye alındı:

1. **Donör Grup Kökleri (`source: "loan-group-roots"`, `form: ""`):**
   - `R-BORROWED-AR` (`pre_diaspora / ar`, `12` üye) — sürgün öncesi Arapça tarihsel/kültürel alıntılar (*курӀэн, мэдрисэ, Ӏустаз, салам, шихь, уэгьий, зейтун*).
   - `R-BORROWED-TUR` (`pre_diaspora / tr`, `2` üye) — sürgün öncesi Türkçe kültürel alıntılar (*пастырма, бадражан*).
   - `R-LOAN-RUS` (`post_diaspora_regional / ru`, `18` üye) — sürgün sonrası Rusça / uluslararası teknik-idari alıntılar (*литр, мыштыку, трагическэ, пуро, реву, синема, сивоскӀэ, сыргъуч, царец, вагонзехуэ, зеплин, жури* vb.).
   - [RootExtractor.ts](file:///d:/projeler/Cerkesce/src/domain/morphology/RootExtractor.ts) boş/tanımsız `root.form` için koruma (`!root.form` eşleşmeme kuralı) ve regresyon testi ile güvenceye alındı.
2. **Üç Katmanlı Ayrışma:** Aynı donör grup kökü (`rootId`) altında farklı etimolojik aileler mutlaka **ayrı `wordFamilyId`** (`WF-BORROWED-QURAN`, `WF-BORROWED-MADRASAH`, `WF-BORROWED-USTADH`, `WF-BORROWED-SALAM`, `WF-BORROWED-SHAYKH`, `WF-LOAN-SINEMA` vb.) ve **ayrı `conceptId`** ile tutulur; yalnız morfolojik/etimolojik olarak aynı gövdeden türeyen ikililer aynı `WF-*` altında toplanır.
3. **Canlı Envanter Özeti (`2026-12-04` `ADY-205` Kapanışı Sonrası):**
   - Toplam `lexeme`: **`41.835`** (`DUP-6`, `L-SHE-FAT-ADY → L-SHE` ve `6.Sherdjes` `ADY` kopya/artifakt temizlikleri sonrası)
   - Toplam `root`: **`4.498`** (`39.014` / **`%93,26`** `rootId` kapsama; `83` adet `R-LOAN-*`/`R-BORROWED-*` kökü dâhil)
   - `families.json` / `word_families.json`: **`7.734 / 7.734`** (`0` senkron sapması)
   - `borrowed`: **`112`** (**`0` köksüz `borrowed`**) · `loanword`: **`5.993`** · `loan_compound`: **`31`**
   - Kalan `native/None` boş `rootId`: **`428`** (tek kelimelik `ADY` kuyruğu **`205 → 0`**; kalanlar: `344` KBD + `17` COMMON tek kelime, `52` çok kelimeli, `15` ek/hybrid/noise)
