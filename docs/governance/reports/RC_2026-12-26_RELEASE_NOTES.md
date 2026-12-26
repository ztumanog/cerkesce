# ÇERKESÇE SÖZLÜK
## Yazılım Sürüm Notları

**Sürüm:** Release Candidate (RC)  
**Tarih:** 26 Aralık 2026  
**Commit:** `6aa3ea3ba73cb0e0e79d5ccf1d89d949081787bb`  
**Durum:** Yayın adayı, üretime henüz dağıtılmadı

### 1. Genel bakış

Çerkesçe Sözlük'ün bu sürüm adayı, sözlük verilerinin bütünlüğünü korurken kullanıcı deneyimini, morfolojik araştırma altyapısını, çok dilli karşılıkları ve veri yönetişimini geliştirmektedir.

### 2. Kullanıcı arayüzü

- Sözlük, morfoloji ve dönüştürücü sayfaları ortak tasarım altında birleştirildi.
- Akıllı klavye ortaklaştırıldı.
- Morfoloji sayfasına akıllı klavye eklendi.
- Açılır/kapanır klavye desteği geliştirildi.
- Latin–Kiril dönüşümü ortak bileşenlerle sunuldu.
- ADY/KBD yazım ayrımı korundu.
- Arama hata durumları ve klavye erişilebilirliği iyileştirildi.

### 3. Sözlük verileri

Son doğrulanan veri envanteri:

| Gösterge | Sayı |
|---|---:|
| Lexeme | 48.729 |
| ADY | 9.292 |
| KBD | 33.242 |
| COMMON | 6.195 |
| Root | 4.673 |
| WordFamily | 7.950 |

Kırık temel referans ve mükerrer Lexeme ID kontrolleri başarıyla geçti.

### 4. Çok dilli sözlük

- İngilizce, Rusça ve Arapça karşılıkların kapsamı artırıldı.
- Kaynak doğrulamalı çeviriler eklendi.
- Dil sızıntıları ve metin kodlama sorunları giderildi.
- Belirsiz karşılıklar REVIEW/HOLD olarak korundu.

### 5. Korpus ve örnekler

- Kaynak tanıklıklı kullanım cümleleri artırıldı.
- Mükerrer örnekler temizlendi.
- OCR ve karakter kodlama sorunları azaltıldı.
- Örneklerin kaynak ve lehçe ayrımına dikkat edildi.

### 6. Morfoloji

- M3 V2 envanteri 387 morfeme ulaştı.
- ADY morfolojik kanıtları geliştirildi.
- Derivation referans bütünlüğü güçlendirildi.
- M3 V1 envanteri korunarak V2 uyumluluk çalışmaları sürdürüldü.

**M3 canlı entegrasyonu bu sürümde etkin değildir.**

### 7. Veri Sağlığı ve yönetişim

- Veri Sağlığı V3 paneli geliştirildi.
- Alan doluluğu, yapısal bütünlük ve kaynak kanıtı göstergeleri genişletildi.
- Lehçe filtreleri ALL / ADY / KBD / COMMON olarak düzenlendi.
- Yanlış eklenen ADG kategorisi kaldırıldı.
- Git ve rapor izlenebilirliği güçlendirildi.

### 8. Performans ve güvenlik

- Büyük kanonik JSON dosyasının yükleme davranışı iyileştirildi.
- API önbelleği geliştirildi.
- Graph karantina işlemleri için geri dönüş testleri eklendi.
- Regresyon testleri genişletildi.

### 9. Kalite doğrulaması

Son bildirilen sonuçlar:

- Veri doğrulama: 57/57 PASS.
- Sertifikasyon: 103/103 PASS.
- Tam Vitest: 1.604/1.604 PASS.
- Build: 64/64 PASS.
- TypeScript: 0 hata.

### 10. Bilinen sınırlamalar

- Bazı ADY Root/WordFamily bağlantıları kanıt beklemektedir.
- Morfolojik ve çok dilli REVIEW kayıtları korunmaktadır.
- M3 canlı entegrasyonu NO-GO durumundadır.
- Üretim dağıtımı henüz yapılmamıştır.

### 11. Sürüm durumu

**RELEASE-CANDIDATE READY**

Bu sürüm, proje sahibinin dağıtım onayı ve üretim ortamı kontrolleri tamamlandıktan sonra yayımlanabilir.

Yeni sürüm etiketi henüz oluşturulmamıştır.
