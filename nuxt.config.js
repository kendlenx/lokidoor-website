import { resolve } from "path";

export default {
  ssr: true,
  target: "static",
  rootDir: "./",
  srcDir: "./src",
  head: {
    title: "Lokidoor Otomasyon",
    meta: [
      { charset: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#000000" },
      {
        name: "og:title",
        content: "Lokidoor Otomasyon",
      },
      {
        name: "description",
        content:
          "Lokidoor Otomasyon ile güçlü çözümler, güvenli alanlar.",
      },
      {
        name: "og:description",
        content:
          "Lokidoor Otomasyon ile güçlü çözümler, güvenli alanlar.",
      },
      {
        name: "og:image",
        content: "/images/logo.png",
      },
      {
        name: "keywords",
        content:
          "",
      },
    ],
    link: [
      { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
      {
        rel: "stylesheet",
        href:
          "https://fonts.googleapis.com/css2?family=Lexend+Deca&display=swap",
      },
    ],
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
