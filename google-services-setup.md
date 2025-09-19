# 🚀 Google Analytics 4 ve Search Console Kurulum Rehberi

## 📊 Google Analytics 4 Kurulum Adımları

### Adım 1: Google Analytics Hesabı Oluştur
1. **https://analytics.google.com** adresine git
2. **"Ölçüm işlemine başlayın"** butonuna tıkla
3. **Hesap Adı**: `Lokidoor Otomasyon`
4. **Ülke**: `Türkiye`
5. **Veri paylaşımı**: İsteğe bağlı (önerilir)

### Adım 2: Property (Mülk) Oluştur
1. **Property Adı**: `Lokidoor Website`
2. **Saat Dilimi**: `(GMT+03:00) Turkey Time`
3. **Para Birimi**: `Turkish Lira (TRY)`
4. **İş Kategorisi**: `Construction and Contracting`
5. **İş Büyüklüğü**: `Small (1-10 employees)`

### Adım 3: Veri Akışı Ayarları
1. **Platform**: `Web`
2. **Website URL**: `https://www.lokidoor.com`
3. **Akış Adı**: `Lokidoor Main Website`

### Adım 4: Measurement ID'yi Al
1. Kurulum tamamlandıktan sonra **Yönetici** → **Veri Akışları**'na git
2. **Measurement ID**'yi kopyala (G-XXXXXXXXXX formatında)

### Adım 5: Kodu Siteye Ekle
```bash
# nuxt.config.js dosyasında şu satırları bul ve güncelle:
'G-XXXXXXXXXX' → Gerçek Measurement ID'nle değiştir
```

---

## 🔍 Google Search Console Kurulum Adımları

### Adım 1: Search Console'a Git
1. **https://search.google.com/search-console** adresine git
2. **"Başla"** butonuna tıkla

### Adım 2: Property Ekle
1. **"URL öneki"** seçeneğini seç
2. **URL**: `https://www.lokidoor.com` (tam URL'yi gir)
3. **"Devam Et"** butonuna tıkla

### Adım 3: Mülkiyet Doğrulaması
1. **"HTML etiketi"** yöntemini seç
2. Meta tag kodunu kopyala:
   ```html
   <meta name="google-site-verification" content="ABCDEFGHIJK..." />
   ```
3. `content=""` içindeki kodu kopyala

### Adım 4: Verification Kodunu Siteye Ekle
```bash
# nuxt.config.js dosyasında şu satırı bul ve güncelle:
'YOUR_GSC_VERIFICATION_CODE_HERE' → Gerçek verification kodu
```

### Adım 5: Doğrulamayı Tamamla
1. Search Console'da **"Doğrula"** butonuna tıkla
2. Başarılı olursa "Doğrulandı" mesajını göreceksin

---

## 📋 Sitemap Gönderimi

### Adım 1: Site Deploy Et
1. Önce siteyi güncellenmiş kodlarla deploy et
2. `https://www.lokidoor.com/sitemap.xml` adresinin çalıştığını kontrol et

### Adım 2: Search Console'da Sitemap Ekle
1. Search Console dashboard'ında **"Sitemaps"** sekmesine git
2. **"Sitemap ekle"** butonuna tıkla
3. **Sitemap URL**: `sitemap.xml` (sadece dosya adı)
4. **"Gönder"** butonuna tıkla

---

## 🎯 Google Tag Manager Kurulum (Opsiyonel)

### Adım 1: GTM Hesabı Oluştur
1. **https://tagmanager.google.com** adresine git
2. **"Hesap oluştur"** butonuna tıkla

### Adım 2: Container Oluştur
1. **Hesap Adı**: `Lokidoor Otomasyon`
2. **Ülke**: `Türkiye`
3. **Container Adı**: `Lokidoor Website`
4. **Platform**: `Web`

### Adım 3: Container ID'yi Al
1. Container oluşturulduktan sonra **GTM-XXXXXXX** kodunu kopyala
2. `nuxt.config.js`'te `GTM-XXXXXXX` placeholder'ını değiştir

---

## ⚡ Hızlı Test ve Doğrulama

### Google Analytics Test
1. Siteyi deploy et
2. `https://www.lokidoor.com` adresini ziyaret et
3. Analytics dashboard'ında **Gerçek Zamanlı** bölümüne bak
4. 1-2 dakika içinde ziyaret görünmeli

### Search Console Test
1. Doğrulama sonrası 24-48 saat bekle
2. **"URL İnceleme"** aracıyla ana sayfayı test et
3. **"Canlı test"** yaparak indexleme durumunu kontrol et

### Schema Markup Test
1. **https://search.google.com/test/rich-results** adresine git
2. Site URL'ini gir: `https://www.lokidoor.com`
3. Schema markup'ların tanındığını kontrol et

---

## 📊 İzleme ve Takip

### İlk Hafta KPI'ları
- [ ] Analytics'te trafik görünür
- [ ] Search Console'da site indexlendi
- [ ] Schema markup'lar tanınıyor
- [ ] Telefon tracking çalışıyor
- [ ] WhatsApp tracking çalışıyor

### İlk Ay Hedefleri
- **Organik trafik**: Baseline oluştur
- **Keyword rankings**: 10+ keyword takip
- **Phone calls**: GTM ile tracking
- **Conversion rate**: Lead generation metriği

---

## 🚨 Önemli Notlar

### Google Analytics
- Measurement ID format: `G-XXXXXXXXXX`
- Veri görünmesi: 24-48 saat
- Gerçek zamanlı: Hemen aktif

### Search Console
- Verification kodu: Meta tag içeriği
- Indexleme: 1-7 gün
- Sitemap işleme: 24-48 saat

### Tag Manager
- Container ID format: `GTM-XXXXXXX`
- Preview modu: Test için kullan
- Debug: GTM Assistant Chrome extension

---

## 🔧 Sorun Giderme

### Analytics Çalışmıyor
1. Measurement ID doğru mu?
2. Ad blocker kapalı mı?
3. Console'da JavaScript hatası var mı?

### Search Console Doğrulamıyor
1. Meta tag doğru yerde mi?
2. HTML syntax hatalı mı?
3. Site erişilebilir mi?

### Schema Markup Tanınmıyor
1. JSON-LD syntax doğru mu?
2. Required alanlar eksik mi?
3. URL'ler geçerli mi?

---

## 🎯 Sıradaki Adım
1. **Google Analytics hesabı oluştur** → Measurement ID al
2. **Search Console'da doğrulama** → Verification kodu al
3. **Kodları güncelle** → nuxt.config.js'i düzenle
4. **Deploy et** → Test ve doğrula

**Ready to go! 🚀**