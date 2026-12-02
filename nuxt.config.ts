import tailwindcss from '@tailwindcss/vite'

const face = (family: string, file: string, extra = '') =>
  `@font-face{font-family:"${family}";src:url(/fonts/${file}) format("woff2");font-display:swap;${extra}}`

export default defineNuxtConfig({
  compatibilityDate: '2026-10-01',
  devtools: { enabled: false },
  modules: ['motion-v/nuxt'],
  css: ['lenis/dist/lenis.css', '~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },
  experimental: { viewTransition: true },
  app: {
    head: {
      htmlAttrs: { lang: 'fr' },
      title: 'Gaël Lacault',
      meta: [{ name: 'description', content: 'Gaël Lacault : fondateur du festival Bouliac On The Rock et instructeur de Jun Fan Jeet Kune Do, représentant de Jesse Glover pour la France.' }],
      link: [
        { rel: 'preload', href: '/fonts/archivo.woff2', as: 'font', type: 'font/woff2', crossorigin: '' },
        { rel: 'preload', href: '/fonts/bodoni.woff2', as: 'font', type: 'font/woff2', crossorigin: '' },
      ],
      style: [{
        innerHTML: [
          face('Archivo', 'archivo.woff2', 'font-weight:100 900;font-stretch:62% 125%;'),
          face('Bodoni Moda', 'bodoni.woff2', 'font-weight:400 900;'),
          face('Bodoni Moda', 'bodoni-italic.woff2', 'font-weight:400 900;font-style:italic;'),
          face('Inter Tight', 'inter-tight.woff2', 'font-weight:100 900;'),
          face('Yellowtail', 'yellowtail.woff2', 'font-weight:400;'),
        ].join(''),
      }],
    },
  },
})
