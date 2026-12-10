export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  ssr: true,
  modules: [
    '@nuxt/eslint',
    '@nuxt/hints',
    '@nuxt/image',
    '@nuxt/scripts',
    '@nuxt/ui',
    '@nuxtjs/i18n',
    '@nuxtjs/seo'
  ],
  i18n: {
    baseUrl: 'https://andersongoularte.netlify.app',
    defaultLocale: 'en',
    strategy: 'prefix_except_default',
    locales: [
      { code: 'en', language: 'en-US', name: 'English', file: 'en.json' },
      { code: 'pt', language: 'pt-BR', name: 'Português', file: 'pt.json' },
      { code: 'it', language: 'it-IT', name: 'Italiano', file: 'it.json' }
    ],
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      redirectOn: 'root',
      fallbackLocale: 'en'
    }
  },
  icon: {
    clientBundle: {
      scan: true,
      icons: ['lucide:menu', 'lucide:x', 'lucide:sun', 'lucide:moon', 'lucide:arrow-up-right', 'lucide:chevron-down', 'lucide:check', 'lucide:search'],
      sizeLimitKb: 256
    },
    serverBundle: 'remote'
  },
  schemaOrg: {
    identity: {
      type: 'Person',
      name: 'Anderson Patricio',
      image: '/me.jpg',
      sameAs: [
        'https://github.com/1Patricio',
        'https://www.linkedin.com/in/andersongpatricio/'
      ]
    }
  },
  image: {
    provider: 'ipx',
    ipx: {
      maxAge: 60 * 60 * 24 * 7
    }
  },
  app: {
    head: {
      meta: [
        {
          name: 'keywords',
          content: 'nuxt portfolio, nuxt developer, nuxt ui example'
        },
      ]
    }
  },
  site:{
    url: 'https://andersongoularte.netlify.app/',
    name: 'Anderson Patricio',
    description: 'Full Stack Developer specialized in Vue.js, Nuxt and Java/Spring Boot. See my projects and experience.',
    keywords: 'vue, vuejs, nuxt, nuxtui'
  },
  ogImage: {
    enabled: true,
    zeroRuntime: true,
    defaults: {
      cacheMaxAgeSeconds: 0
    }
  },
  nitro: {
    preset: 'netlify',
    prerender: {
      routes: ['/', '/pt', '/it']
    }
  }
})
