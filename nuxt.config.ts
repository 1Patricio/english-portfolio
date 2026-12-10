export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  ssr: true,
  runtimeConfig: {
    githubToken: ''
  },
  modules: [
    '@nuxt/eslint',
    '@nuxt/hints',
    '@nuxt/image',
    '@nuxt/scripts',
    '@nuxt/ui',
    '@nuxtjs/seo'
  ],
  icon: {
    clientBundle: {
      scan: true,
      icons: ['lucide:menu', 'lucide:x', 'lucide:sun', 'lucide:moon', 'lucide:arrow-up-right'],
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
    domains: ['avatars.githubusercontent.com'],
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
      routes: ['/']
    }
  }
})
