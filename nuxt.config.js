import { resolve } from "path";

export default {
  ssr: true,
  target: "static",
  rootDir: "./",
  srcDir: "./src",
  head: {
    title: "Lokidoor Otomasyon | Ankara Otomatik Kapı, Kepenk, Bariyer Sistemleri",
    titleTemplate: "%s | Lokidoor Otomasyon",
    htmlAttrs: {
      lang: 'tr',
      dir: 'ltr'
    },
    meta: [
      { charset: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#0466ff" },
      { "http-equiv": "X-UA-Compatible", content: "IE=edge" },
      
      // Primary Meta Tags
      {
        name: "title",
        content: "Lokidoor Otomasyon | Ankara Otomatik Kapı, Kepenk, Bariyer Sistemleri"
      },
      {
        name: "description",
        content: "Ankara'da otomatik kapı, kepenk, bariyer sistemleri kurulumu ve bakımı. 23+ yıl tecrübe, 250+ proje, %100 müşteri memnuniyeti. Hemen arayın: 0553 186 91 46"
      },
      {
        name: "keywords",
        content: "ankara otomatik kapı, kepenk montajı, bariyer sistemleri, hangar kapıları, seksiyonel kapı, yangın kapısı, motorlu kepenk, elektrik tesisatı, sıhhi tesisat, ankara otomasyon, keçiören otomasyon"
      },
      { name: "author", content: "Lokidoor Otomasyon" },
      { name: "robots", content: "index, follow" },
      { name: "googlebot", content: "index, follow" },
      
      // Open Graph / Facebook
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "tr_TR" },
      { property: "og:site_name", content: "Lokidoor Otomasyon" },
      {
        property: "og:title",
        content: "Lokidoor Otomasyon | Ankara Otomatik Kapı, Kepenk, Bariyer Sistemleri"
      },
      {
        property: "og:description",
        content: "Ankara'da otomatik kapı, kepenk, bariyer sistemleri kurulumu ve bakımı. 23+ yıl tecrübe, 250+ proje, %100 müşteri memnuniyeti."
      },
      {
        property: "og:image",
        content: "/images/logo.png"
      },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Lokidoor Otomasyon - Ankara Otomatik Kapı Sistemleri" },
      { property: "og:url", content: "https://www.lokidoor.com" },
      
      // Twitter
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@lokidoor" },
      {
        name: "twitter:title",
        content: "Lokidoor Otomasyon | Ankara Otomatik Kapı, Kepenk, Bariyer Sistemleri"
      },
      {
        name: "twitter:description",
        content: "Ankara'da otomatik kapı, kepenk, bariyer sistemleri kurulumu ve bakımı. 23+ yıl tecrübe, 250+ proje, %100 müşteri memnuniyeti."
      },
      {
        name: "twitter:image",
        content: "/images/logo.png"
      },
      
      // Business Info
      { name: "geo.region", content: "TR-06" },
      { name: "geo.placename", content: "Ankara" },
      { name: "geo.position", content: "39.9917266;32.8782293" },
      { name: "ICBM", content: "39.9917266, 32.8782293" },
      
      // Apple
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-status-bar-style", content: "black-translucent" },
      { name: "apple-mobile-web-app-title", content: "Lokidoor" },
      
      // Microsoft
      { name: "msapplication-TileColor", content: "#0466ff" },
      
      // Google Search Console Verification - Replace with actual verification code
      { name: "google-site-verification", content: "EfqNz33Xphs_kN_7heCGYW2hjd6ZDXDTOT82R7FnsfA" }
    ],
    link: [
      { rel: "canonical", href: "https://www.lokidoor.com" },
      { rel: "alternate", hreflang: "tr", href: "https://www.lokidoor.com" },
      { rel: "alternate", hreflang: "x-default", href: "https://www.lokidoor.com" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: true },
      { rel: "sitemap", type: "application/xml", href: "/sitemap.xml" },
      { rel: "manifest", href: "/manifest.json" },
      // Favicon and Logo references
      { rel: "icon", type: "image/png", href: "/images/logo.png" },
      { rel: "apple-touch-icon", href: "/images/logo.png" },
      { rel: "shortcut icon", href: "/images/logo.png" },
    ],
    script: [
      // Google Analytics 4 - External script load
      {
        async: true,
        src: 'https://www.googletagmanager.com/gtag/js?id=G-S5RTF05F41'
      },
      // JSON-LD Schema for Organization (Logo görünümü için)
      {
        type: 'application/ld+json',
        json: {
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "Lokidoor Otomasyon",
          "url": "https://www.lokidoor.com",
          "logo": "https://www.lokidoor.com/images/logo.png",
          "image": "https://www.lokidoor.com/images/logo.png",
          "sameAs": [
            "https://www.facebook.com/lokidoor",
            "https://www.instagram.com/lokidoor",
            "https://www.linkedin.com/company/lokidoor"
          ],
          "contactPoint": {
            "@type": "ContactPoint",
            "telephone": "+90-553-186-91-46",
            "contactType": "customer service",
            "areaServed": "TR",
            "availableLanguage": "Turkish"
          },
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Keçiören",
            "addressLocality": "Ankara",
            "postalCode": "06000",
            "addressCountry": "TR"
          },
          "description": "Ankara'da otomatik kapı, kepenk, bariyer sistemleri kurulumu ve bakımı. 23+ yıl tecrübe, 250+ proje, %100 müşteri memnuniyeti.",
          "foundingDate": "2000",
          "slogan": "Güvenilir Otomasyon Çözümleri"
        }
      }
    ]
  },
  css: ["@/stylesheets/root.sass"],
  plugins: [
    {
      mode: "client",
      src: "@/plugins/maps.js",
    },
    {
      mode: "client",
      src: "@/plugins/gtm.js",
    },
    {
      mode: "client",
      src: "@/plugins/google-analytics.js",
    },
  ],
  env: {
    GOOGLE_API_KEY: process.env.GOOGLE_API_KEY,
  },
  components: true,
  modules: ["nuxt-buefy"],
  buildModules: [["@nuxtjs/dotenv", { path: resolve("./") }]],
  
  // Server middleware to serve static files
  serverMiddleware: [
    resolve(__dirname, 'server-middleware/static-files.js')
  ],
  
  // Performance optimizations
  render: {
    bundleRenderer: {
      shouldPreload: (file, type) => {
        return ['script', 'style', 'font'].includes(type)
      }
    }
  },
  
  
  // Static file configuration
  static: {
    prefix: false
  },
  
  // Generate configuration for static deployment
  generate: {
    fallback: true, // Enable SPA fallback for dynamic routes
    routes: [
      '/',
      '/hizmetler/hangar-kapilari',
      '/hizmetler/shelter-kapilari',
      '/hizmetler/blok-yol-bariyerleri',
      '/hizmetler/yangin-kapilari',
      '/hizmetler/motorlu-kepenkler',
      '/hizmetler/seksiyonel-kapilar',
      '/hizmetler/bomba-tahrikli-kapilar',
      '/hizmetler/bariyer-sistemleri',
      '/hizmetler/otomatik-kapi',
      '/hizmetler/kepenk-sistemleri',
      '/ankara-otomasyon',
      '/kecioren-otomasyon'
    ],
    // Ensure static files are copied
    exclude: [],
    // Copy static files during generate
    staticAssets: {
      base: '/static',
      versionBase: '_nuxt',
      dir: 'static',
      version: false
    }
  },
  
  // Build optimization
  build: {
    // Optimize CSS extraction
    extractCSS: process.env.NODE_ENV === 'production',
    
    // Code splitting
    splitChunks: {
      layouts: true,
      pages: true,
      commons: true
    },
    
    // Minimize and compress
    html: {
      minify: {
        collapseBooleanAttributes: true,
        decodeEntities: true,
        minifyCSS: true,
        minifyJS: true,
        processConditionalComments: true,
        removeEmptyAttributes: true,
        removeRedundantAttributes: true,
        trimCustomFragments: true,
        useShortDoctype: true
      }
    }
  },
};
