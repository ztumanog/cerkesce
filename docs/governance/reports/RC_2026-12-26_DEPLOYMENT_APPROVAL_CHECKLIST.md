# ÇERKESÇE SÖZLÜK
## Üretim Dağıtımı Onay Kontrol Listesi

**Proje sahibi:** Zeki Tuman, Yusuf Tuman  
**Proje:** Çerkesçe Sözlük / Çerkesçe Dil Korpusu  
**Depo:** `ztumanog/cerkesce`  
**Dal:** `main`  
**Sürüm adayı commit:** `6aa3ea3ba73cb0e0e79d5ccf1d89d949081787bb`  
**Durum:** RELEASE-CANDIDATE READY / DEPLOYMENT NOT APPROVED

### A. Kaynak kod ve Git bütünlüğü

- [x] Sürüm adayı commit'i belirlenmiş.
- [x] HEAD ile origin/main eşitliği raporlanmış.
- [x] Force push yapılmamış.
- [x] Sertifikalı veri etiketi korunmuş.
- [ ] Üretim dağıtımında kullanılacak commit sabitlenmiş.
- [ ] Üretimdeki mevcut sürümün commit SHA'sı kaydedilmiş.
- [ ] Üretim geri dönüş noktası doğrulanmış.

### B. Test ve veri bütünlüğü

- [x] `validate:data`: 57/57 PASS.
- [x] TypeScript: 0 hata.
- [x] `test:cert`: 103/103 PASS.
- [x] Tam Vitest: 1.604/1.604 PASS.
- [x] Build: 64/64 PASS.
- [x] M3 V1/V2 bütünlüğü korunmuş.
- [ ] Üretim ortamında smoke test tamamlanmış.
- [ ] Üretim raporlarının güncelliği doğrulanmış.

### C. Uygulama işlevleri

- [x] Üç sözlük sayfasının ortak arayüzü geliştirilmiş.
- [x] Akıllı klavye kullanıcı kontrolü tamamlanmış.
- [x] Latin–Kiril dönüşümü uygulanmış.
- [x] ADG yanlış kategorisi kaldırılmış.
- [ ] Üretimde sözlük araması doğrulanmış.
- [ ] Üretimde morfoloji sayfası doğrulanmış.
- [ ] Üretimde dönüştürücü doğrulanmış.
- [ ] Mobil tarayıcı kabul testi tamamlanmış.

### D. Güvenlik ve altyapı

- [ ] Hedef üretim sunucusu veya platformu doğrulanmış.
- [ ] Ortam değişkenleri ve gizli anahtar yönetimi kontrol edilmiş.
- [ ] HTTPS ve alan adı yönlendirmeleri doğrulanmış.
- [ ] Üretim erişim yetkileri kontrol edilmiş.
- [ ] Bağımlılık ve güvenlik taraması değerlendirilmiş.
- [ ] Yedekleme ve geri dönüş yöntemi sınanmış.
- [ ] İzleme, log ve hata bildirimleri doğrulanmış.

### E. Mimari korumalar

- [x] M3 V1: 373 kayıt, dondurulmuş.
- [x] M3 V2: 387 kayıt, korunmuş.
- [x] M3 canlı entegrasyonu: NO-GO.
- [x] 9.451 HIGH morfem eşleştirmesi uygulanmamış.
- [x] Sertifikalı veri etiketi değiştirilmemiş.
- [ ] Üretim yapılandırmasının bu kararları koruduğu doğrulanmış.

### F. Dağıtım kararı

**GO için zorunlu koşullar:**

1. Hedef üretim ortamı doğrulanmış olmalı.
2. Önceki üretim sürümü ve geri dönüş yöntemi belirlenmiş olmalı.
3. Güvenlik kontrolleri kabul edilmiş olmalı.
4. Kritik testler PASS olmalı.
5. Proje sahibi dağıtımı açıkça onaylamalı.

**Mevcut karar: NO-GO FOR DEPLOYMENT**

Bu karar, uygulamanın başarısız olduğu anlamına gelmez. Üretim dağıtımı için gerekli operasyonel onayların henüz tamamlanmadığını gösterir.

**Onaylayan:** Zeki Tuman, Yusuf Tuman  
**Onay durumu:** Bekleniyor
