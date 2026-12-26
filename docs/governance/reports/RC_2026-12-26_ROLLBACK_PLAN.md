# ÇERKESÇE SÖZLÜK
## Üretim Dağıtımı Geri Dönüş Planı

**Plan durumu:** TASLAK  
**Sorumlu:** Dağıtımı gerçekleştiren yetkili  
**Proje sahibi:** Zeki Tuman, Yusuf Tuman  
**Sürüm adayı:** `6aa3ea3ba73cb0e0e79d5ccf1d89d949081787bb`

### 1. Amaç

Yeni sürümün üretimde kritik sorun oluşturması durumunda, hizmeti önceki doğrulanmış üretim sürümüne geri döndürmek.

### 2. Dağıtım öncesi hazırlık

Dağıtım başlamadan önce:

1. Mevcut üretim commit SHA'sını kaydet.
2. Mevcut çalışan uygulama paketini koru.
3. Üretim yapılandırmasının güvenli yedeğini al.
4. Kanonik JSON dosyalarının SHA-256 değerlerini kaydet.
5. Üretim raporlarının ve gerekli kalıcı verilerin yedeğini al.
6. Önceki sürümün yeniden başlatılabilir olduğunu doğrula.
7. Geri dönüş işlemini izole ortamda dene.

### 3. Geri dönüş tetikleyicileri

Aşağıdaki durumlardan biri gerçekleşirse geri dönüş değerlendirmesi başlatılır:

- Sözlük araması kullanılamıyor.
- Morfoloji veya dönüştürücü kritik hata veriyor.
- Kanonik veriler yüklenemiyor.
- Root/WordFamily/Concept referans bütünlüğü bozuluyor.
- Kritik güvenlik açığı ortaya çıkıyor.
- Üretim uygulaması sürekli çöküyor.
- M3 NO-GO koruması ihlal ediliyor.

### 4. Geri dönüş yöntemi

**Tercih edilen yöntem: Önceki üretim paketini yeniden dağıtmak.**

İşlem sırası:

1. Yeni dağıtımı durdur.
2. Hata ve log kayıtlarını koru.
3. Önceki doğrulanmış üretim paketini seç.
4. Önceki sürümün yapılandırmasını geri yükle.
5. Gerekli veri ve rapor uyumluluğunu kontrol et.
6. Uygulamayı yeniden başlat.
7. Sözlük, morfoloji ve dönüştürücü smoke testlerini çalıştır.
8. Hizmetin normale döndüğünü doğrula.

**Git geçmişini geri yazma.**

`git reset --hard`, force push veya rebase kullanma.

Gerekirse kaynak kodda ayrı düzeltme ya da `git revert` commit'i oluştur.

### 5. Veri güvenliği

- Kanonik JSON dosyaları doğrudan değiştirilmez.
- Geri dönüş sırasında başka ajanların dosyalarına dokunulmaz.
- Sertifikalı veri etiketi korunur.
- Geri dönüş işlemi veri kaybına neden olmamalıdır.
- Eski ve yeni sürüm veri sözleşmeleri karşılaştırılır.

### 6. Geri dönüş sonrası doğrulama

Aşağıdaki işlevler kontrol edilir:

- `/sozluk`
- `/sozluk/morphology`
- `/sozluk/converter`
- `/admin/yonetim/veri-sagligi`
- Kanonik veri yükleme.
- Latin–Kiril dönüştürme.
- ADY/KBD ayrımı.
- Akıllı klavye.
- M3 NO-GO.

### 7. Kapanış raporu

Geri dönüş gerçekleşirse raporda:

- Olay zamanı.
- Hatanın açıklaması.
- Etkilenen sürüm.
- Geri dönülen commit.
- Uygulanan işlemler.
- Veri bütünlüğü sonucu.
- Hizmetin yeniden doğrulanması.
- Yeni dağıtım için kalan engeller.

bulunmalıdır.

**Önemli:** `v1.0.0-data-certified` etiketi bir veri sertifikasyon noktasıdır. Otomatik olarak önceki üretim uygulaması kabul edilmeyecektir.

### 8. Nihai karar

Geri dönüş planı, üretim ortamının gerçek altyapısına göre kesinleştirilecektir.

**Durum: TASLAK / HENÜZ TEST EDİLMEDİ**
