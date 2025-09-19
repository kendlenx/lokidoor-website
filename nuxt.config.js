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
        content: "/images/lokidoor-og-image.jpg"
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
        content: "/images/lokidoor-og-image.jpg"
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
      { name: "msapplication-config", content: "/browserconfig.xml" },
      
      // Google Search Console Verification - Replace with actual verification code
      { name: "google-site-verification", content: "EfqNz33Xphs_kN_7heCGYW2hjd6ZDXDTOT82R7FnsfA" }
    ],
    link: [
      { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
      { rel: "canonical", href: "https://www.lokidoor.com" },
      { rel: "alternate", hreflang: "tr", href: "https://www.lokidoor.com" },
      { rel: "alternate", hreflang: "x-default", href: "https://www.lokidoor.com" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: true },
      { rel: "sitemap", type: "application/xml", href: "/sitemap.xml" },
      { rel: "manifest", href: "/manifest.json" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32x32.png" },
      { rel: "icon", type: "image/png", sizes: "16x16", href: "/favicon-16x16.png" },
    ],
    script: [
      // Google Analytics 4 - Replace 'G-XXXXXXXXXX' with your actual Measurement ID
      {
        async: true,
        src: 'https://www.googletagmanager.com/gtag/js?id=G-S5RTF05F41'
      },
      {
        innerHTML: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-S5RTF05F41', {
            page_title: document.title,
            page_location: window.location.href,
            custom_map: {
              'custom_parameter_1': 'service_interest',
              'custom_parameter_2': 'contact_method',
              'custom_parameter_3': 'business_type',
              'custom_parameter_4': 'service_area'
            },
            // Enhanced measurement features
            enhanced_measurement: {
              scroll: true,
              outbound_clicks: true,
              site_search: true,
              video_engagement: true,
              file_download: true
            }
          });
        `,
        type: 'text/javascript',
        charset: 'utf-8'
      },
      
      // Google Tag Manager - Replace 'GTM-XXXXXXX' with your actual Container ID
      {
        innerHTML: `
          (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-T9FZ3K2P');
        `,
        type: 'text/javascript',
        charset: 'utf-8'
      }
    ],
    __dangerouslyDisableSanitizersByTagID: {
      'gtag-inline-script': ['innerHTML']
    }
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
  ],
  env: {
    GOOGLE_API_KEY: process.env.GOOGLE_API_KEY,
  },
  components: true,
  modules: ["nuxt-buefy"],
  buildModules: [["@nuxtjs/dotenv", { path: resolve("./") }]],
  
  // Performance optimizations
  render: {
    bundleRenderer: {
      shouldPreload: (file, type) => {
        return ['script', 'style', 'font'].includes(type)
      }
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
