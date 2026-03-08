// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss', '@nuxt/eslint', '@primevue/nuxt-module'],
  primevue: {
    options: {
      theme: {
        preset: 'Aura',
      },
    },
  },
  css: ['primeicons/primeicons.css'],
  eslint: {
    config: {
      standalone: false,
    },
  },
})
