// Applies the visitor's language after hydration (before it, Vue would report text mismatches).
// A head script hides the page meanwhile for non-French visitors (html.lang-pending), so nobody sees
// the French text flash first.
export default defineNuxtPlugin((nuxt) => {
  const { setLang } = useLang()
  nuxt.hook('app:mounted', async () => {
    const stored = localStorage.getItem('lang')
    await setLang(detectLang(stored, navigator.languages ?? [navigator.language]), { animate: false, remember: !!stored })
    requestAnimationFrame(() => document.documentElement.classList.remove('lang-pending'))
  })
})
