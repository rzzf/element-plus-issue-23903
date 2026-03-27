export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@element-plus/nuxt'],
  elementPlus: {
    importStyle: 'scss',
    cache: true,
    imports: [['useLocale', 'es/hooks/use-locale/index.mjs']],
  },
})
