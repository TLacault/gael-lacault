// Screenshot every page in scroll steps at desktop and phone width, and report console errors.
// usage: node test/shoot.mjs [baseUrl] [outDir]
import puppeteer from 'puppeteer-core'
const base = process.argv[2] ?? 'http://localhost:3311'
const out = process.argv[3] ?? 'test/shots'
const lang = process.env.LANG_SITE ?? 'fr' // stored site language for the run
import { mkdirSync } from 'node:fs'
mkdirSync(out, { recursive: true })
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome-stable', headless: true, args: ['--hide-scrollbars'] })
for (const [w, h, tag] of [[1440, 900, 'd'], [390, 844, 'm']]) {
  for (const path of ['/', '/festival', '/jeet-kune-do']) {
    const page = await browser.newPage()
    await page.setViewport({ width: w, height: h, isMobile: tag === 'm', hasTouch: tag === 'm' })
    await page.evaluateOnNewDocument(l => localStorage.setItem('lang', l), lang)
    page.on('console', m => m.type() === 'error' && console.log(`[${tag} ${path}] console:`, m.text()))
    page.on('pageerror', e => console.log(`[${tag} ${path}] pageerror:`, e.message))
    await page.goto(base + path, { waitUntil: 'load', timeout: 90000 })
    await new Promise(r => setTimeout(r, 3000))
    const name = path === '/' ? 'home' : path.slice(1)
    const total = await page.evaluate(() => document.documentElement.scrollHeight)
    const iw = await page.evaluate(() => innerWidth)
    if (iw !== w) console.log(`[${tag} ${path}] innerWidth ${iw} != ${w} (sideways overflow)`)
    let i = 0
    for (let y = 0; y < total && i < 40; y += h * 0.9, i++) {
      await page.evaluate(y => window.scrollTo(0, y), y)
      await new Promise(r => setTimeout(r, 700))
      await page.screenshot({ path: `${out}/${lang}-${name}-${tag}-${String(i).padStart(2, '0')}.jpg`, quality: 60 })
    }
    console.log(`${tag} ${path}: ${i} shots, height ${total}`)
    await page.close()
  }
}
await browser.close()
