// Language switch + hover previews, in a real (headless) browser with a fine pointer.
// usage: node test/interact.mjs [baseUrl]
import puppeteer from 'puppeteer-core'
const base = process.argv[2] ?? 'http://localhost:3311'
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome-stable', headless: true })
const page = await browser.newPage()
await page.setViewport({ width: 1440, height: 900 })
// headless reports a coarse pointer and no hover: stub matchMedia like a desktop mouse
// (a real MediaQueryList's .matches can't be overwritten, so return a plain object)
await page.evaluateOnNewDocument(() => {
  const mm = window.matchMedia.bind(window)
  window.matchMedia = q => /pointer:\s*fine|hover:\s*hover/.test(q) ? { matches: true, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} } : mm(q)
})
const errors = []
page.on('pageerror', e => errors.push(e.message))
page.on('console', m => m.type() === 'error' && errors.push(m.text()))
await page.evaluateOnNewDocument(() => localStorage.removeItem('lang'))
await page.setExtraHTTPHeaders({ 'Accept-Language': 'en-US,en' })
await page.evaluateOnNewDocument(() => Object.defineProperty(navigator, 'languages', { get: () => ['en-US', 'en'] }))
const check = (ok, msg) => { console.log(ok ? 'ok  ' : 'FAIL', msg); if (!ok) process.exitCode = 1 }

await page.goto(base + '/festival', { waitUntil: 'load' })
await new Promise(r => setTimeout(r, 2500))
let h = await page.$eval('#histoire .kick', el => el.textContent)
check(h === 'The story', `auto-detected English (got "${h}")`)
check(await page.$eval('html', el => el.lang) === 'en', 'html lang="en"')
await page.click('.nav-lang button[lang="fr"]')
await new Promise(r => setTimeout(r, 1200))
h = await page.$eval('#histoire .kick', el => el.textContent)
check(h === 'L’histoire', `switch to French (got "${h}")`)
check(await page.evaluate(() => localStorage.getItem('lang')) === 'fr', 'choice remembered')

// band hover preview follows the cursor
const row = await page.$('.band:nth-child(2)')
await row.scrollIntoView()
await new Promise(r => setTimeout(r, 800))
const box = await row.boundingBox()
await page.mouse.move(box.x + 100, box.y + box.height / 2, { steps: 5 })
await new Promise(r => setTimeout(r, 700))
const hp = await page.$eval('.hp', el => ({ on: el.classList.contains('on'), src: el.querySelector('img')?.getAttribute('src'), t: getComputedStyle(el).transform, fine: matchMedia('(pointer: fine)').matches }))
check(hp.on && hp.src?.includes('SXmW-SlABbk'), `band preview shows The Mercury Riots (${hp.src})`)
check(hp.t !== 'none', 'preview positioned at the cursor')

await page.goto(base + '/jeet-kune-do', { waitUntil: 'load' })
await new Promise(r => setTimeout(r, 2000))
const tech = await page.$('.tech-row:nth-child(3)')
await tech.scrollIntoView()
await new Promise(r => setTimeout(r, 800))
const tb = await tech.boundingBox()
await page.mouse.move(tb.x + 300, tb.y + tb.height / 2, { steps: 5 })
await new Promise(r => setTimeout(r, 700))
const src = await page.$eval('.hp img', el => el.getAttribute('src')).catch(() => null)
check(src?.includes('biu-jee'), `technique preview shows biu jee (${src})`)
check(await page.$eval('html', el => getComputedStyle(el).backgroundColor) === 'rgb(13, 12, 11)', 'dark page backdrop behind the language cross-fade')

// phone: swipe the timeline, the counter follows and the photo in view turns to colour
const phone = await browser.newPage()
await phone.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true })
await phone.goto(base + '/jeet-kune-do', { waitUntil: 'load' })
await new Promise(r => setTimeout(r, 2000))
await phone.$eval('#parcours', el => el.scrollIntoView())
await new Promise(r => setTimeout(r, 600))
await phone.$eval('#parcours .fx-hscroll', el => { const c = el.querySelectorAll('.tl-card')[4]; el.scrollTo({ left: c.offsetLeft - 16 }) })
await new Promise(r => setTimeout(r, 900))
const m = await phone.evaluate(() => ({ count: document.querySelector('.tl-count b').textContent, inView: document.querySelectorAll('.tl-card')[4].classList.contains('in-view'), filter: getComputedStyle(document.querySelectorAll('.tl-card')[4].querySelector('img')).filter }))
check(m.count === '05', `swipe counter follows (got ${m.count})`)
check(m.inView && !m.filter.includes('grayscale(1)'), `photo in view is in colour (${m.filter})`)
check(errors.length === 0, `no console errors ${errors.join(' | ')}`)
await browser.close()
