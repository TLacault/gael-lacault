export type Lang = 'fr' | 'en'
/** A piece of copy in both languages. */
export type T = { fr: string; en: string }

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Site language. French is what the static HTML ships with; the client switches after hydration
 * (lang.client.ts) to the stored choice or the browser's language.
 */
export function useLang() {
  const lang = useState<Lang>('lang', () => 'fr')
  const t = (fr: string, en: string) => (lang.value === 'en' ? en : fr)
  const tr = (s: T) => s[lang.value]
  const locale = computed(() => (lang.value === 'en' ? 'en-US' : 'fr-FR'))
  const num = (n: number) => n.toLocaleString(locale.value)

  /** Cross-fades the whole page through a View Transition, so the swap reads as one soft change. */
  async function setLang(next: Lang, { animate = true, remember = true } = {}) {
    if (remember) localStorage.setItem('lang', next)
    if (next === lang.value) return
    const apply = async () => { lang.value = next; await nextTick() }
    if (!animate || !document.startViewTransition || reduced()) return apply()
    const root = document.documentElement
    root.classList.add('vt-lang')
    await document.startViewTransition(apply).finished.catch(() => {})
    root.classList.remove('vt-lang')
  }
  return { lang, t, tr, num, locale, setLang }
}

/** Language to use when the visitor hasn't picked one: French for French browsers, English otherwise. */
export function detectLang(stored: string | null, browser: readonly string[]): Lang {
  if (stored === 'fr' || stored === 'en') return stored
  return (browser[0] ?? 'fr').toLowerCase().startsWith('fr') ? 'fr' : 'en'
}
