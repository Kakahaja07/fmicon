// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2026-12-30",
  devtools: { enabled: false },
  app: {
    head: {
      title: "fmicon: Nuxt example",
      meta: [{ name: "viewport", content: "width=device-width, initial-scale=1" }],
    },
  },
});
