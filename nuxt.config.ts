import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: ["nuxt-i18n-micro"],
  css: ["./app/assets/css/main.css"],
  app: {
    pageTransition: { name: "page", mode: "out-in" },
  },
  i18n: {
    locales: [
      { code: "fr", iso: "fr-FR", dir: "ltr" },
      { code: "en", iso: "en-US", dir: "ltr" },
    ],
    defaultLocale: "fr",
    translationDir: "locales",
    meta: true,
    fallbackLocale: "fr",
    autoDetectLanguage: false,
  },
  vite: {
    plugins: [tailwindcss()],
  },
  routeRules: {
    "/": { ssr: true },
    "/ssr": { ssr: true },
    "/ssg": { ssr: true },
    "/spa": { ssr: false },
    "/isr": { isr: 60 },
    "/swr": { swr: 30 },
    "/lifecycle": { ssr: true },
    "/hybrid": { ssr: true },
    "/en": { ssr: true },
    "/en/ssr": { ssr: true },
    "/en/ssg": { ssr: true },
    "/en/spa": { ssr: false },
    "/en/isr": { isr: 60 },
    "/en/swr": { swr: 30 },
    "/en/lifecycle": { ssr: true },
    "/en/hybrid": { ssr: true },
  },
});
