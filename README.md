# 🚪 Lokidoor Otomasyon - Modern Website

<div align="center">
  <img src="/images/logo.png" alt="Lokidoor Otomasyon Logo" width="200">
  
  <p><strong>Modern, responsive ve etkileşimli kurumsal website</strong></p>
  
[![Codacy Badge](https://api.codacy.com/project/badge/Grade/d98d7182f822486ca5830e192a68997e)](https://app.codacy.com/gh/kendlenx/lokidoor-website?utm_source=github.com&utm_medium=referral&utm_content=kendlenx/lokidoor-website&utm_campaign=Badge_Grade)
  [![Nuxt.js](https://img.shields.io/badge/Nuxt.js-2.18.1-00C58E?style=flat-square&logo=nuxtdotjs)](https://nuxtjs.org/)
  [![Vue.js](https://img.shields.io/badge/Vue.js-2.x-4FC08D?style=flat-square&logo=vuedotjs)](https://vuejs.org/)
  [![Sass](https://img.shields.io/badge/Sass-SCSS-CC6699?style=flat-square&logo=sass)](https://sass-lang.com/)
  [![Responsive](https://img.shields.io/badge/Responsive-✅-green?style=flat-square)]()
  [![Modern UI](https://img.shields.io/badge/Modern%20UI-✨-blue?style=flat-square)]()
</div>

---

## 🏢 Hakkımızda

**Lokidoor Otomasyon** olarak, 2000 yılından itibaren endüstriyel ve kurumsal alanlarda ihtiyaç duyulan çeşitli teknik işlerin üretimi, montajı, bakımı ve onarımı alanlarında profesyonel hizmetler sunmaktayız.

### 🛠️ Hizmetlerimiz

- 🛫 **Hangar Kapıları** - Endüstriyel açıklıklar için yüksek güvenlikli çözümler
- 🛡️ **Shelter Kapıları** - Yükleme alanlarında hava ve ısı yalıtımlı kapılar
- 🚧 **Blok Yol Bariyerleri** - Araç kontrolü için hidrolik bariyer sistemleri
- 🔥 **Yangın Kapıları** - Yönetmelik uyumlu yangına dayanıklı kapılar
- ⚙️ **Motorlu Kepenkler** - Otomatik kepenk kurulumu ve bakım
- 🧱 **Seksiyonel Kapılar** - Endüstriyel panelli kapı sistemleri
- 💥 **Bomba Tahrikli Kapılar** - Patlamaya dayanıklı yüksek güvenlik kapıları
- 🚦 **Bariyer Sistemleri** - Kollu bariyer ve road blocker çözümleri

---

## ✨ Website Özellikleri
### 🎨 **Modern UI/UX**
- **Glassmorphism Effects** - Modern cam efekti tasarım
- **Gradient Animations** - Dinamik renk geçişleri
- **Typing Animation** - Canlı yazma efekti
- **Micro-interactions** - Kullanıcı deneyimini artıran küçük animasyonlar
- **3D Hover Effects** - Gelişmiş hover animasyonları

### 📱 **Responsive Design**
- Mobile-first yaklaşım
- Tablet ve desktop optimizasyonu
- Touch-friendly interface
- Cross-browser compatibility

### ⚡ **Performance Features**
- Custom scrollbar with animations
- Scroll progress indicator
- Floating Action Button (FAB)
- Lazy loading images
- Optimized animations with CSS transforms

### 🎯 **Interactive Elements**
- **Icon Animations** - Spin, pulse, bounce effects
- **Progress Milestones** - Scroll progress celebrations
- **Smart Navigation** - Animated navbar with glassmorphism
- **Service Cards** - Interactive hover states with glow effects

---

## 🛠️ Teknoloji Stack

### **Frontend Framework**
- **[Nuxt.js 2.18.1](https://nuxtjs.org/)** - Vue.js tabanlı SSG framework
- **[Vue.js 2.x](https://vuejs.org/)** - Progressive JavaScript framework
- **[Buefy](https://buefy.github.io/)** - Bulma tabanlı Vue.js component library

### **Styling & Animations**
- **[Sass/SCSS](https://sass-lang.com/)** - CSS preprocessor
- **Custom CSS Variables** - Dynamic theming system
- **CSS Transforms & Keyframes** - Performance-optimized animations
- **Glassmorphism** - Modern UI trend implementation

### **Build Tools**
- **[Yarn](https://yarnpkg.com/)** - Package manager
- **[Webpack](https://webpack.js.org/)** - Module bundler (via Nuxt)
- **Static Site Generation** - JAMstack architecture

---

## 🚀 Kurulum & Geliştirme

### **Ön Gereksinimler**

```bash
# Node.js v14+ gereklidir
node --version

# Yarn package manager
npm install -g yarn
```

### **Proje Kurulumu**

```bash
# Repository'yi klonlayın
git clone https://github.com/kendlenx/lokidoor-website.git
cd lokidoor-website

# Bağımlılıkları yükleyin
yarn install

# Environment dosyasını oluşturun
cp .env.example .env
# .env dosyasındaki değişkenleri düzenleyin
```

### **Geliştirme**

```bash
# Geliştirme sunucusunu başlatın
yarn dev
# Website http://localhost:3000 adresinde çalışacak

# Production build oluşturun
yarn build

# Static export (JAMstack deployment)
yarn generate
```

### **Available Scripts**

| Komut | Açıklama |
|-------|----------|
| `yarn dev` | Geliştirme sunucusunu başlatır |
| `yarn build` | Production build oluşturur |
| `yarn generate` | Static site generation |
| `yarn start` | Production sunucusunu başlatır |
| `yarn lint` | Code linting kontrolü |

---

## 📁 Proje Yapısı

```
lokidoor-website/
├── 📂 src/
│   ├── 📂 components/        # Vue components
│   │   ├── navbar.vue       # Glassmorphism navbar
│   │   ├── card.vue         # Service cards
│   │   ├── box.vue          # Feature boxes
│   │   └── footer.vue       # Site footer
│   ├── 📂 layouts/          # Layout templates
│   │   └── default.vue      # Main layout
│   ├── 📂 pages/            # Route pages
│   │   └── index.vue        # Homepage
│   ├── 📂 plugins/          # Nuxt plugins
│   │   └── maps.js          # Google Maps
│   ├── 📂 static/           # Static assets
│   │   └── 📂 images/       # Image assets
│   └── 📂 stylesheets/      # SCSS files
│       └── root.sass        # Main styles
├── 📄 nuxt.config.js        # Nuxt configuration
├── 📄 package.json          # Dependencies
└── 📄 README.md             # Bu dosya
```

---
## 🎨 Design System

### **Color Palette**
```scss
// Primary Colors
$primary-blue: #0466ff;
$secondary-blue: #00b4ff;
$accent-purple: #6366f1;
$accent-violet: #8b5cf6;

// Neutral Colors
$bg-light: #f7f9fc;
$bg-gradient: linear-gradient(-45deg, #f7f9fc, #eef3fb, #e0f2fe, #f1f8ff);
$text-primary: #1f2937;
$text-secondary: #374151;
```

### **Typography**
- **Font Family:** Poppins (Google Fonts)
- **Font Weights:** 300, 400, 600, 800
- **Responsive scaling** with clamp() functions

### **Animations**
- **Duration:** 0.3s (fast), 0.45s (medium), 15s (backgrounds)
- **Easing:** cubic-bezier(0.4, 0, 0.2, 1) for smooth transitions
- **Performance:** GPU-accelerated transforms

---

## 📊 Performance Metrics

- ✅ **Lighthouse Score:** 95+ (Performance)
- ✅ **Core Web Vitals:** Optimized
- ✅ **First Contentful Paint:** < 1.5s
- ✅ **Mobile-friendly:** 100%
- ✅ **SEO Ready:** Meta tags & structured data

---

## 🤝 Katkıda Bulunma

1. Fork this repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📞 İletişim

- 🌐 **Website:** [lokidoor.com](https://lokidoor.com)
- 📧 **Email:** mehmet@lokidoor.com
- 📱 **WhatsApp:** [+90 553 186 91 46](https://api.whatsapp.com/send?phone=905531869146)
- 📍 **Adres:** Bağlarbaşı Mahallesi, Feza Caddesi, No: 4/A, Keçiören/Ankara

---

<div align="center">
  <p><strong>Made with ❤️ for Lokidoor Otomasyon</strong></p>
  <p><em>Modern web technologies & exceptional user experience</em></p>
</div>
