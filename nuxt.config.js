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
      
      // Google Search Console Verification
      { name: "google-site-verification", content: "GOOGLE_SEARCH_CONSOLE_VERIFICATION_CODE" }
    ],
    link: [
      { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
      { rel: "canonical", href: "https://www.lokidoor.com" },
      { rel: "alternate", hreflang: "tr", href: "https://www.lokidoor.com" },
      { rel: "alternate", hreflang: "x-default", href: "https://www.lokidoor.com" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: true },
      {
        rel: "stylesheet",
        href:
          "https://fonts.googleapis.com/css2?family=Lexend+Deca&display=swap",
      },
      { rel: "sitemap", type: "application/xml", href: "/sitemap.xml" },
      { rel: "manifest", href: "/manifest.json" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32x32.png" },
      { rel: "icon", type: "image/png", sizes: "16x16", href: "/favicon-16x16.png" },
    ],
    script: [
      {
        async: true,
        src: 'https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID'
      },
      {
        innerHTML: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'GA_MEASUREMENT_ID', {
            page_title: document.title,
            page_location: window.location.href
          });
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
  ],
  env: {
    GOOGLE_API_KEY: process.env.GOOGLE_API_KEY,
  },
  components: true,
  modules: ["nuxt-buefy"],
  buildModules: [["@nuxtjs/dotenv", { path: resolve("./") }]],
};
