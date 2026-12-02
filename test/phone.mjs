// Phone first screens (390 × 760, the visible area under a mobile browser bar), FR and EN.
// usage: node test/phone.mjs [baseUrl] [outDir]
import puppeteer from 'puppeteer-core'
import { mkdirSync } from 'node:fs'
const base = process.argv[2] ?? 'http://localhost:3311'
const out = process.argv[3] ?? 'test/shots'
mkdirSync(out, { recursive: true })
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome-stable', headless: true })
for (const lang of ['fr', 'en']) for (const path of ['/', '/festival', '/jeet-kune-do']) {
  const page = await browser.newPage()
  await page.setViewport({ width: 390, height: 760, isMobile: true, hasTouch: true, deviceScaleFactor: 2 })
  await page.evaluateOnNewDocument(l => localStorage.setItem('lang', l), lang)
  await page.goto(base + path, { waitUntil: 'load' })
  await new Promise(r => setTimeout(r, 2500))
  const clipped = await page.evaluate(() => [...document.querySelectorAll('.ls, .nav-other, .hero-founder')].filter(el => { const r = el.getBoundingClientRect(); return r.width && (r.left < 0 || r.right > innerWidth) }).map(el => el.className))
  if (clipped.length) console.log(`[${lang} ${path}] off-screen:`, clipped)
  await page.screenshot({ path: `${out}/phone-${lang}-${path === '/' ? 'home' : path.slice(1)}.png` })
  await page.close()
}
await browser.close()
