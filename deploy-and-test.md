# 🚀 Site Deploy ve Test Rehberi

## 📦 Build ve Deploy Süreci

### Option 1: Static Site Generation (Önerilen)
```bash
# 1. Dependencies install
npm install

# 2. Build for production
npm run generate

# 3. Built files check
ls -la dist/
```

### Option 2: Server-Side Rendering
```bash
# 1. Build for SSR
npm run build

# 2. Start production server
npm run start
```

### Option 3: Netlify Deploy (One-click)
```bash
# 1. Connect GitHub repository
# 2. Build command: npm run generate
# 3. Publish directory: dist/
# 4. Auto-deploy on git push
```

---

## 🔧 Pre-Deploy Checklist

### Gerekli ID'leri Güncelle
```bash
# nuxt.config.js içinde:
- G-XXXXXXXXXX → Gerçek GA4 Measurement ID
- GTM-XXXXXXX → Gerçek GTM Container ID  
- YOUR_GSC_VERIFICATION_CODE_HERE → GSC verification kodu
```

### Environment Variables (.env)
```env
# Google Services
GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX
GOOGLE_TAG_MANAGER_ID=GTM-XXXXXXX
GOOGLE_SITE_VERIFICATION=verification_code

# API Keys
GOOGLE_API_KEY=your_maps_api_key

# Site Configuration
BASE_URL=https://www.lokidoor.com
```

### Meta Data Kontrol
- [ ] Title tags optimize edildi
- [ ] Meta descriptions yazıldı  
- [ ] Open Graph images mevcut
- [ ] Favicon set edildi
- [ ] Schema markup test edildi

---

## 🧪 Post-Deploy Test Listesi

### 1. SEO & Meta Test
```bash
# Test URLs:
https://www.lokidoor.com
https://www.lokidoor.com/sitemap.xml
https://www.lokidoor.com/robots.txt
https://www.lokidoor.com/manifest.json
```

**Test Tools:**
- [Google Rich Results Test](https://search.google.com/test/rich-results)
- [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/)
- [Twitter Card Validator](https://cards-dev.twitter.com/validator)

### 2. Performance Test
```bash
# Tools:
- PageSpeed Insights: https://pagespeed.web.dev/
- GTmetrix: https://gtmetrix.com/  
- WebPageTest: https://www.webpagetest.org/

# Hedef Skorlar:
- Mobile: 85+ 
- Desktop: 90+
- Core Web Vitals: All Green
```

### 3. Analytics Test
```bash
# Google Analytics Real-Time:
1. Site ziyaret et
2. GA dashboard → Real-Time
3. 1-2 dakika içinde görünmeli

# Tag Manager Debug:
1. GTM Preview mode aktif et
2. Tag firing'ları kontrol et
3. Events track ediliyor mu?
```

### 4. Mobile & Responsive Test
```bash
# Test Devices:
- iPhone SE (375px)
- iPhone 12 (390px) 
- iPad (768px)
- Desktop (1024px+)

# Test Points:
- Navigation working
- Contact buttons clickable  
- Maps loading
- Images responsive
- Typography readable
```

### 5. Contact & Lead Test
```bash
# Phone Links:
- tel:+905531869146 ✓
- tel:+905441489714 ✓

# WhatsApp Link:
- wa.me/905531869146 ✓

# Email Link:
- mailto:mehmet@lokidoor.com ✓

# Maps Links:
- Directions working ✓
- Map view working ✓
```

---

## 📊 Analytics Verification

### Google Analytics 4 Check
```bash
# Real-Time Test:
1. Visit: https://www.lokidoor.com
2. GA4 → Real-time → Overview
3. Check: 1+ active user

# Event Tracking Test:
- Page view events
- Click events (phone, WhatsApp)
- Scroll tracking
- Time on page
```

### Google Search Console Check  
```bash
# URL Inspection:
1. GSC → URL Inspection
2. Test URL: https://www.lokidoor.com
3. Status: "URL is on Google" ✓

# Sitemap Status:
1. GSC → Sitemaps
2. Submitted: sitemap.xml
3. Status: Success ✓
```

### Schema Markup Validation
```bash
# Rich Results Test:
1. https://search.google.com/test/rich-results
2. URL: https://www.lokidoor.com
3. Results: 
   - LocalBusiness ✓
   - Organization ✓
   - ContactPoint ✓
```

---

## 🚀 Performance Optimization Check

### Core Web Vitals Targets
```bash
LCP (Largest Contentful Paint): <2.5s
FID (First Input Delay): <100ms
CLS (Cumulative Layout Shift): <0.1
FCP (First Contentful Paint): <1.8s
TTI (Time to Interactive): <3.8s
```

### Network Optimization
```bash
# Gzip/Brotli compression: ✓
# Image optimization: ✓
# CSS minification: ✓
# JavaScript minification: ✓
# CDN usage: Check if needed
```

---

## 🔍 SEO Quick Audit

### On-Page SEO
- [ ] H1 tags unique and descriptive
- [ ] Meta titles under 60 characters
- [ ] Meta descriptions 150-160 characters
- [ ] Alt tags on all images
- [ ] Internal linking structure
- [ ] URL structure SEO-friendly

### Technical SEO  
- [ ] HTTPS enabled
- [ ] Canonical URLs set
- [ ] XML sitemap accessible
- [ ] Robots.txt configured
- [ ] 404 pages handled
- [ ] Page load speed optimized

### Local SEO
- [ ] NAP consistency
- [ ] Local schema markup
- [ ] Google My Business linked
- [ ] Local citations planned

---

## 🎯 Go-Live Checklist

### Pre-Launch (1 Day Before)
- [ ] All placeholder IDs updated
- [ ] Analytics tracking tested
- [ ] Mobile responsiveness verified
- [ ] Contact forms working
- [ ] Performance optimized
- [ ] SEO elements verified

### Launch Day
- [ ] Deploy to production
- [ ] Test all functionality
- [ ] Submit to Search Console
- [ ] Monitor real-time analytics
- [ ] Social media announcement
- [ ] Share with stakeholders

### Post-Launch (First Week)
- [ ] Monitor analytics daily
- [ ] Check for crawl errors
- [ ] Verify schema markup
- [ ] Track local rankings
- [ ] Collect initial feedback
- [ ] Plan content updates

---

## 🚨 Common Issues & Fixes

### Analytics Not Working
```bash
# Checklist:
1. Measurement ID correct? (G-XXXXXXXXXX)
2. Ad blocker disabled?
3. JavaScript errors in console?
4. Privacy settings blocking?

# Debug:
- Use GA Debugger Chrome extension
- Check Network tab for gtag requests
- Verify Real-time reports
```

### Schema Markup Errors
```bash
# Common Fixes:
1. JSON-LD syntax validation
2. Required properties missing
3. Invalid URL formats
4. Date format issues

# Tools:
- schema.org validator
- Google Rich Results Test
- JSON-LD Playground
```

### Performance Issues
```bash
# Quick Fixes:
1. Enable gzip compression
2. Optimize image sizes
3. Minify CSS/JS
4. Use CDN for assets
5. Reduce HTTP requests

# Tools:
- PageSpeed Insights
- WebPageTest
- GTmetrix
```

---

## 📈 Success Metrics (First Month)

### Traffic Goals
- **Organic Traffic**: +50% (baseline)
- **Direct Traffic**: +100%  
- **Referral Traffic**: +200%

### Engagement Goals
- **Average Session Duration**: >2 minutes
- **Pages per Session**: >2.5
- **Bounce Rate**: <60%

### Conversion Goals
- **Phone Calls**: Track with GTM
- **WhatsApp Messages**: Track clicks
- **Contact Form**: Set up if needed
- **Map Directions**: Track requests

### Local SEO Goals
- **GMB Views**: +200%
- **Local Pack Rankings**: Top 5 (3 keywords)
- **Google Reviews**: 10+ reviews
- **Citation Building**: 20+ directories

**Your site is ready for prime time! 🎉🚀**

---

## 🎯 Next Actions
1. **Update IDs** → Replace all placeholder codes
2. **Deploy** → Choose deployment method
3. **Test** → Run full test suite
4. **Monitor** → Track metrics daily
5. **Optimize** → Continuous improvements

**Let's launch! 🚀**