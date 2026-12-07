export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  devtools: { enabled: false },
  sourcemap: { server: false, client: false },
  nitro: {
    sourceMap: false,
    minify: false,
    prerender: {
      crawlLinks: false,
      routes: []
    }
  },
  modules: ['@nuxtjs/tailwindcss'],
  css: ['~/assets/css/main.css'],
  vite: {
    server: {
      watch: {
        ignored: ['**/public/wp-content/**', '**/public/_wp/**', '**/public/_blog/**']
      }
    }
  },
  app: {
    head: {
      title: 'RP Web Expert | Local SEO, Website Strategy & Google Business Profile Expert',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'Helping service businesses improve their online visibility through practical website strategy, Local SEO, Google Business Profile optimisation, and AI Search Visibility.'
        }
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap'
        }
      ]
    }
  }
})
