# 🚀 Lokidoor SEO İzleme ve Analytics Rehberi

## 📊 Kurulum Tamamlanan Özellikler

### ✅ 1. Schema.org Structured Data
- **LocalBusiness Schema**: ✓ Kuruldu
- **Organization Schema**: ✓ Kuruldu  
- **WebSite Schema**: ✓ Kuruldu
- **7/24 Hizmet Bilgisi**: ✓ Eklendi
- **Rich Snippets**: Google tarafından tanınıyor

**Test URL**: `test-schema.html` dosyası ile [Google Rich Results Test](https://search.google.com/test/rich-results)

### ✅ 2. Technical SEO
- **XML Sitemap**: ✓ `/sitemap.xml`
- **Robots.txt**: ✓ `/robots.txt`
- **Canonical URLs**: ✓ Kuruldu
- **Meta Tags**: ✓ Open Graph, Twitter Cards
- **PWA Manifest**: ✓ Kuruldu

## 🎯 Aktif Edilecek Servisler

### 1. Google Analytics 4 (GA4)
```bash
# Measurement ID alınacak adımlar:
1. https://analytics.google.com → Hesap oluştur
2. Web sitesi için property oluştur
3. Measurement ID'yi kopyala (G-XXXXXXXXXX formatında)
4. nuxt.config.js'te 'GA_MEASUREMENT_ID' değiştirilecek
```

**Takip Edilecek Metrikler**:
- Telefon aramaları: `+905531869146` & `+905441489714`
- WhatsApp tıklamaları: `wa.me/905531869146`
- Email tıklamaları: `mehmet@lokidoor.com`
- Hizmet ilgi alanları (8 farklı hizmet)
- Scroll depth & time on page
- Mobile vs Desktop kullanım

### 2. Google Search Console (GSC)
```bash
# Kurulum adımları:
1. https://search.google.com/search-console
2. "URL prefix" seçeneğiyle site ekle: https://www.lokidoor.com
3. HTML tag verification kodu al
4. nuxt.config.js'te 'GOOGLE_SEARCH_CONSOLE_VERIFICATION_CODE' güncelle
5. Sitemap submit et: /sitemap.xml
```

**İzlenecek Keyword'ler**:
- ankara otomatik kapı
- kepenk montajı ankara
- hangar kapısı
- bariyer sistemleri
- shelter kapısı ankara
- yangın kapısı
- seksiyonel kapı ankara
- motorlu kepenk
- lokidoor otomasyon
- keçiören otomasyon

### 3. Google Tag Manager (GTM)
**Container ID**: Kurulacak
- Enhanced E-commerce tracking
- Custom event tracking
- Conversion tracking
- Lead generation tracking

## 📈 KPI Hedefleri (İlk 3 Ay)

### Organik Trafik
- **Hedef**: %200 artış
- **Mevcut**: Baseline oluşturulacak
- **Takip**: GA4 Organic Search traffic

### Local SEO
- **Google My Business**: Optimize edilecek
- **Local Citations**: Directory submission
- **Online Reviews**: 50+ review hedefi

### Conversion Tracking
- **Telefon Aramaları**: Call tracking kurulumu
- **WhatsApp Mesajları**: GTM ile tracking
- **Email İletişim**: Form submission tracking
- **Quote Requests**: Lead tracking

### Keyword Rankings
**Hedef Top 10 Keywords**:
1. "ankara otomatik kapı" → Hedef: #3
2. "kepenk montajı ankara" → Hedef: #5  
3. "hangar kapısı" → Hedef: #7
4. "bariyer sistemleri ankara" → Hedef: #8
5. "shelter kapısı" → Hedef: #10

## 🛠️ Hızlı Kurulum Adımları

### Adım 1: Google Analytics 4
```bash
1. analytics.google.com → Create Account
2. Property Name: "Lokidoor Otomasyon"
3. Measurement ID'yi kopyala
4. nuxt.config.js'te güncelле
```

### Adım 2: Search Console
```bash
1. search.google.com/search-console
2. Add Property → URL prefix → https://www.lokidoor.com
3. Verification code'u nuxt.config.js'e ekle
4. Submit sitemap: /sitemap.xml
```

### Adım 3: Tag Manager
```bash
1. tagmanager.google.com → Create Account
2. Container Name: "Lokidoor Website"
3. Container ID'yi plugins/gtm.js'e ekle
4. Enhanced tracking aktif et
```

## 📊 Reporting Dashboard

### Haftalık Rapor
- **Organic Traffic**: Artış/azalış %
- **Keyword Rankings**: Top 20 position changes
- **Phone Calls**: Tracking via GTM
- **WhatsApp Leads**: Click tracking
- **Core Web Vitals**: Performance metrics

### Aylık Rapor  
- **Conversion Rate**: Lead generation efficiency
- **ROI Analysis**: Traffic → Leads → Sales
- **Competitor Analysis**: Position changes
- **Technical SEO**: Health check & fixes

## 🚨 Acil Aksiyonlar

### 1. Immediate (Bu hafta)
- [ ] GA4 Measurement ID kurulumu
- [ ] GSC verification & sitemap submit
- [ ] Schema markup test & validation
- [ ] Phone call tracking setup

### 2. Short-term (2 hafta)
- [ ] GTM container setup & tracking
- [ ] Local citations audit & submission
- [ ] Google My Business optimization
- [ ] Competitor keyword analysis

### 3. Medium-term (1 ay)
- [ ] Content optimization for target keywords
- [ ] Technical performance optimization
- [ ] Link building strategy implementation
- [ ] Local SEO campaign launch

## 📞 İletişim Takibi

Tüm iletişim kanalları GTM ile otomatik tracking:
- ✅ **Telefon**: tel:+905531869146 & tel:+905441489714
- ✅ **WhatsApp**: wa.me/905531869146
- ✅ **Email**: mailto:mehmet@lokidoor.com
- ✅ **Harita**: Google Maps directions tracking

---

## 🎯 Sonraki Adım
**Google Analytics 4 Measurement ID**'sini almak ve nuxt.config.js'te güncellemek!