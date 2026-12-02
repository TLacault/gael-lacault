<script setup lang="ts">
import gsap from 'gsap'
import { bands, festivalVideos } from '~/data/content'

useHead({ title: 'Bouliac On The Rock · Gaël Lacault', htmlAttrs: { style: '--sb-thumb:#111;--sb-track:#fff3dc' } })

const root = ref<HTMLElement>()
const title = ref<HTMLElement>()
const word = (s: string) => [...s]

const stats = [
  { n: 19, suffix: '', label: 'éditions', sub: '2006 → 2025, une pause covid', bg: 'var(--color-sun)' },
  { n: 7000, suffix: '+', label: 'entrées', sub: 'sur une journée', bg: 'var(--color-pink)' },
  { n: 650, suffix: '', label: 'voitures US', sub: 'venues de toute la France', bg: 'var(--color-sky)' },
  { n: 80, suffix: '+', label: 'groupes', sub: 'de France, d’Europe et d’Australie', bg: 'var(--color-mint)' },
]

const skills = [
  { title: 'Équipes', color: 'var(--color-pink)', text: 'Recruter, former et faire tourner une équipe de bénévoles le jour J : accueil, parking, buvette, scène, sécurité.', chips: ['bénévoles', 'planning', 'sécurité', 'buvette'] },
  { title: 'Communication', color: 'var(--color-sky)', text: 'Affiches, presse locale, réseaux sociaux, partenaires et mairie : faire venir le public, année après année.', chips: ['affiches', 'presse', 'réseaux', 'mairie'] },
  { title: 'Préparation', color: 'var(--color-sun)', text: 'Un an de préparation pour une journée : autorisations, technique son et lumière, plan du site, prestataires.', chips: ['J-365', 'autorisations', 'technique', 'plan du site'] },
  { title: 'Réseau', color: 'var(--color-mint)', text: 'Des contacts déjà là : groupes, tourneurs, clubs auto, exposants, sponsors. Il sait qui appeler.', chips: ['groupes', 'tourneurs', 'clubs auto', 'sponsors'] },
]

useGsap(root, (mm) => {
  // Signature hero: each letter of the title widens and thickens near the pointer (Archivo's wdth + wght axes).
  // Idle for 2.5 s → a ghost pointer sweeps across so the title never sits still.
  mm.add(MOTION_OK, () => {
    const letters = gsap.utils.toArray<HTMLElement>('.hero-l')
    let px = -1e4, py = -1e4, last = -1e4
    const onMove = (e: PointerEvent) => { px = e.clientX; py = e.clientY; last = performance.now() }
    const centers = () => letters.map((l) => { const r = l.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 } })
    let cs = centers()
    const onResize = () => (cs = centers())
    const tick = () => {
      const now = performance.now()
      let x = px, y = py
      if (now - last > 2500) {
        const r = title.value!.getBoundingClientRect()
        x = r.left + r.width * (0.5 + 0.55 * Math.sin(now / 1300))
        y = r.top + r.height * (0.5 + 0.35 * Math.cos(now / 900))
      }
      letters.forEach((l, i) => {
        const d = Math.hypot(cs[i]!.x - x, cs[i]!.y - y)
        const k = Math.max(0, 1 - d / 380)
        l.style.fontVariationSettings = `"wdth" ${70 + k * 55}, "wght" ${600 + k * 300}`
      })
    }
    addEventListener('pointermove', onMove, { passive: true })
    addEventListener('scroll', onResize, { passive: true })
    addEventListener('resize', onResize)
    gsap.ticker.add(tick)

    // counters
    gsap.utils.toArray<HTMLElement>('.stat-n').forEach((el) => {
      const n = Number(el.dataset.n)
      const o = { v: 0 }
      gsap.to(o, { v: n, ease: 'power2.out', scrollTrigger: { trigger: el, ...REVEAL }, onUpdate: () => (el.textContent = Math.round(o.v).toLocaleString('fr-FR')) })
    })
    // reveals
    gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
      gsap.fromTo(el, { y: 60, rotate: Number(el.dataset.reveal || 0), opacity: 0 }, { y: 0, rotate: 0, opacity: 1, ease: 'power2.out', scrollTrigger: { trigger: el, ...REVEAL } })
    })
    gsap.utils.toArray<HTMLElement>('.band').forEach((el, i) => {
      gsap.fromTo(el, { xPercent: i % 2 ? 12 : -12, opacity: 0 }, { xPercent: 0, opacity: 1, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'clamp(top 90%)', end: 'clamp(top 60%)', scrub: 0.5 } })
    })
    return () => {
      gsap.ticker.remove(tick)
      removeEventListener('pointermove', onMove); removeEventListener('scroll', onResize); removeEventListener('resize', onResize)
    }
  })
})
</script>

<template>
  <div ref="root" class="rock">
    <header class="nav">
      <NuxtLink to="/" class="nav-home">Gaël Lacault</NuxtLink>
      <nav class="nav-links" aria-label="Sections">
        <a href="#histoire">Histoire</a><a href="#affiches">Affiches</a><a href="#groupes">Groupes</a><a href="#savoir-faire">Savoir-faire</a><a href="#contact">Contact</a>
      </nav>
      <NuxtLink to="/jeet-kune-do" class="nav-other">Jeet Kune Do →</NuxtLink>
    </header>

    <!-- HERO -->
    <section class="hero section">
      <div class="hero-bg dots" aria-hidden="true" />
      <span class="sticker sticker--circle" aria-hidden="true" />
      <span class="sticker sticker--squig" aria-hidden="true" />
      <span class="sticker sticker--tri" aria-hidden="true" />
      <p class="hero-kick"><span>Festival</span> voitures américaines & rock · Bouliac (33) · 2006 – 2025</p>
      <h1 ref="title" class="hero-title" aria-label="Bouliac On The Rock">
        <span class="hero-line" aria-hidden="true"><span v-for="(c, i) in word('BOULIAC')" :key="i" class="hero-l">{{ c }}</span></span>
        <span class="hero-line hero-line--mid" aria-hidden="true"><span v-for="(c, i) in word('ON THE')" :key="i" class="hero-l">{{ c === ' ' ? ' ' : c }}</span></span>
        <span class="hero-line hero-line--pink" aria-hidden="true"><span v-for="(c, i) in word('ROCK')" :key="i" class="hero-l">{{ c }}</span></span>
      </h1>
      <figure class="hero-card brut">
        <img src="/img/botr/Oz_yex903O0.webp" alt="Gaël Lacault, fondateur et organisateur, au festival en 2024">
        <figcaption><b>Gaël Lacault</b> fondateur & organisateur</figcaption>
      </figure>
      <p class="hero-intro">
        Trois potes, quelques voitures américaines sur un parking. Vingt ans plus tard, une journée de rock et de chrome
        qui attire des milliers de personnes et des groupes venus du bout du monde.
      </p>
      <FxScrollCue class="hero-cue" label="Faire défiler" />
    </section>

    <FxVelocityMarquee class="marquee" :speed="70">
      <span v-for="w in ['American cars', 'Rock’n’roll', 'Bouliac', 'Chrome', 'Live', 'Since 2006']" :key="w" class="marquee-item">{{ w }} <i aria-hidden="true">★</i></span>
    </FxVelocityMarquee>

    <!-- STORY + NUMBERS -->
    <section id="histoire" class="story section">
      <div class="wrap">
        <h2 class="h2" data-reveal="-3">D’un rendez-vous entre potes<br><mark>à 7 000 entrées</mark></h2>
        <div class="story-cols">
          <p data-reveal>En 2006, c’est un rassemblement de passionnés : trois amateurs de rock, leurs voitures américaines et un parking à Bouliac. On met un groupe sur une remorque, on sort les barbecues.</p>
          <p data-reveal>Chaque année, Gaël voit plus grand : une vraie scène, des têtes d’affiche, des clubs auto de toute la France. Le festival devient le rendez-vous de la rentrée en Gironde, jusqu’à être inscrit dans les tournées internationales.</p>
        </div>
        <div class="stats">
          <div v-for="(s, i) in stats" :key="s.label" class="stat brut" :style="{ background: s.bg, rotate: `${[-2, 1.5, -1, 2][i]}deg` }">
            <p class="stat-num"><span class="stat-n" :data-n="s.n">{{ s.n.toLocaleString('fr-FR') }}</span>{{ s.suffix }}</p>
            <p class="stat-label">{{ s.label }}</p>
            <p class="stat-sub">{{ s.sub }}</p>
          </div>
        </div>
        <h3 class="h3" data-reveal>La courbe, édition par édition</h3>
        <GrowthChart />
      </div>
    </section>

    <!-- POSTERS -->
    <div id="affiches"><PosterRing /></div>

    <!-- BANDS -->
    <section id="groupes" class="bands section">
      <div class="wrap">
        <h2 class="h2" data-reveal="2">Ils ont joué<br>à <mark class="mark-sky">Bouliac</mark></h2>
      </div>
      <ul class="band-list">
        <li v-for="(b, i) in bands" :key="b.name" class="band" :style="{ '--c': ['var(--color-pink)', 'var(--color-sun)', 'var(--color-sky)', 'var(--color-mint)', 'var(--color-grape)'][i % 5] }">
          <span class="band-i">{{ String(i + 1).padStart(2, '0') }}</span>
          <span class="band-name">{{ b.name }}</span>
          <span v-if="b.from || b.note" class="band-meta">{{ [b.from, b.note].filter(Boolean).join(' · ') }}</span>
        </li>
        <li class="band band--more"><span class="band-name">+ des dizaines d’autres</span></li>
      </ul>

      <div class="wrap tour">
        <div class="tour-card brut" data-reveal="-2">
          <img src="/img/botr/lEHXtgGmCtM.webp" alt="Electric Mary sur la scène de Bouliac On The Rock, 2023" loading="lazy">
          <div class="tour-copy">
            <p class="tour-tag">Tournée officielle</p>
            <p class="tour-title">Electric Mary, de Melbourne à Bouliac</p>
            <p>Le groupe de rock australien a inscrit Bouliac On The Rock comme date officielle de sa tournée européenne en 2023. Un festival de village sur la carte d’une tournée internationale : c’est le réseau que Gaël a construit.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- KNOW-HOW -->
    <section id="savoir-faire" class="know section">
      <div class="wrap">
        <p class="kick">Au-delà des voitures et du rock</p>
        <h2 class="h2" data-reveal="-2">Votre événement,<br><mark class="mark-sun">organisé par quelqu’un qui l’a fait 19 fois</mark></h2>
        <p class="know-lede" data-reveal>Concert, salon, rassemblement, fête de ville, événement d’entreprise : Gaël met à votre service vingt ans d’organisation, une équipe qui sait tenir une journée de plusieurs milliers de personnes, et le carnet d’adresses qui va avec.</p>
        <div class="skills">
          <article v-for="(s, i) in skills" :key="s.title" class="skill brut brut-hover" :data-reveal="[-3, 2, -2, 3][i]">
            <span class="skill-tab" :style="{ background: s.color }">{{ String(i + 1).padStart(2, '0') }}</span>
            <h3 class="skill-title">{{ s.title }}</h3>
            <p>{{ s.text }}</p>
            <ul class="skill-chips"><li v-for="c in s.chips" :key="c">{{ c }}</li></ul>
          </article>
        </div>
      </div>
    </section>

    <!-- VIDEOS -->
    <section class="vids section">
      <div class="wrap">
        <h2 class="h2" data-reveal="2">En images</h2>
        <div class="vid-grid">
          <figure v-for="(v, i) in festivalVideos" :key="v.id" class="vid brut" :data-reveal="i % 2 ? 2 : -2">
            <YtFacade :id="v.id" :title="v.title">
              <span class="vid-play" aria-hidden="true">▶</span>
            </YtFacade>
            <figcaption><b>{{ v.year }}</b> {{ v.title }}</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <!-- CONTACT -->
    <section id="contact" class="contact section">
      <div class="wrap contact-grid">
        <div>
          <h2 class="h2" data-reveal="-2">Un événement<br>en tête ?</h2>
          <p class="contact-lede">Parlez-en à Gaël : une idée, une date, un lieu suffisent pour commencer.</p>
        </div>
        <ContactForm variant="rock" subject="Événement" />
      </div>
    </section>

    <footer class="foot">
      <span>© Gaël Lacault</span>
      <NuxtLink to="/jeet-kune-do">L’autre facette : Jeet Kune Do →</NuxtLink>
    </footer>
  </div>
</template>

<style scoped>
.rock { background: var(--color-cream); color: var(--color-ink); font-family: var(--font-sans); }
.wrap { width: min(1240px, 90vw); margin-inline: auto; }
.h2 { font: 900 clamp(2.4rem, 6.5vw, 5.8rem)/.88 var(--font-rock); font-stretch: 120%; text-transform: uppercase; letter-spacing: -.02em; }
.h2 mark { background: var(--color-pink); color: var(--color-ink); padding: 0 .15em; box-decoration-break: clone; -webkit-box-decoration-break: clone; }
.h2 .mark-sky { background: var(--color-sky); } .h2 .mark-sun { background: var(--color-sun); }
.h3 { font: 900 1.6rem var(--font-rock); text-transform: uppercase; margin: 5rem 0 1.5rem; }
.kick { font: 800 .85rem var(--font-rock); letter-spacing: .2em; text-transform: uppercase; background: var(--color-ink); color: var(--color-sun); display: inline-block; padding: .4rem .6rem; margin-bottom: 1.2rem; }

.nav { position: fixed; z-index: 50; top: 1rem; left: 50%; translate: -50% 0; width: min(1240px, 94vw); display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: .6rem .8rem; background: var(--color-cream); border: 3px solid var(--color-ink); box-shadow: 4px 4px 0 var(--color-ink); font: 800 .8rem var(--font-rock); text-transform: uppercase; }
.nav-links { display: flex; gap: 1.4rem; }
.nav-links a:hover, .nav-home:hover { text-decoration: underline 3px var(--color-pink); text-underline-offset: 4px; }
.nav-other { background: var(--color-ink); color: var(--color-cream); padding: .45rem .8rem; }
@media (max-width: 860px) { .nav-links { display: none; } }

.hero { position: relative; min-height: 100dvh; padding: 8rem 5vw 4rem; display: grid; grid-template-columns: 1fr auto; grid-template-rows: auto 1fr auto; gap: 1.5rem 3vw; }
.hero-bg { position: absolute; inset: 0; opacity: .1; }
.hero-kick { grid-column: 1 / -1; font-weight: 700; position: relative; }
.hero-kick span { background: var(--color-ink); color: var(--color-sun); padding: .25rem .5rem; margin-right: .5rem; font-family: var(--font-rock); text-transform: uppercase; }
.hero-title { position: relative; font: 900 clamp(3.4rem, 12.5vw, 13rem)/.8 var(--font-rock); text-transform: uppercase; letter-spacing: -.01em; display: grid; align-content: center; }
.hero-line { display: block; white-space: nowrap; }
.hero-l { display: inline-block; font-variation-settings: "wdth" 70, "wght" 600; }
.hero-line--mid { color: transparent; -webkit-text-stroke: 3px var(--color-ink); }
.hero-line--pink { color: var(--color-pink); -webkit-text-stroke: 3px var(--color-ink); paint-order: stroke fill; text-shadow: 8px 8px 0 var(--color-ink); }
.hero-card { position: relative; align-self: center; width: clamp(200px, 22vw, 320px); background: var(--color-sun); rotate: 4deg; padding: .6rem .6rem 0; }
.hero-card img { aspect-ratio: 4/5; width: 100%; object-fit: cover; object-position: 60% 50%; border: 3px solid var(--color-ink); }
.hero-card figcaption { padding: .6rem .2rem .7rem; font-size: .85rem; }
.hero-card b { font-family: var(--font-rock); text-transform: uppercase; display: block; font-size: 1.1rem; }
.hero-intro { position: relative; max-width: 46ch; font-size: clamp(1rem, 1.4vw, 1.25rem); font-weight: 500; background: #fff; border: 3px solid var(--color-ink); padding: 1rem 1.2rem; box-shadow: 6px 6px 0 var(--color-sky); }
.hero-cue { position: absolute; bottom: 2rem; right: 5vw; --accent: var(--color-pink); }
.sticker { position: absolute; pointer-events: none; animation: float 7s ease-in-out infinite; }
.sticker--circle { width: 7vw; aspect-ratio: 1; border-radius: 50%; background: var(--color-sky); border: 3px solid var(--color-ink); top: 18%; right: 32%; }
.sticker--tri { width: 0; height: 0; border-left: 2.5vw solid transparent; border-right: 2.5vw solid transparent; border-bottom: 4.4vw solid var(--color-mint); bottom: 14%; right: 38%; filter: drop-shadow(3px 3px 0 var(--color-ink)); animation-delay: -3s; }
.sticker--squig { width: 12vw; height: 2vw; bottom: 30%; left: 52%; background: radial-gradient(circle at 50% 0, transparent 45%, var(--color-grape) 46% 70%, transparent 71%) 0 0/2vw 2vw; animation-delay: -5s; }
@keyframes float { 50% { translate: 0 -16px; rotate: 8deg; } }
@media (prefers-reduced-motion: reduce) { .hero-l { font-variation-settings: "wdth" 100, "wght" 800; } }
@media (max-width: 767px) {
  .hero { grid-template-columns: 1fr; padding-top: 6.5rem; }
  .hero-card { width: 55vw; justify-self: end; margin-top: -1rem; }
  .hero-title { font-size: 17vw; }
  .sticker--circle { width: 16vw; right: 6%; top: 12%; }
  .hero-cue { display: none; }
}

.marquee { background: var(--color-ink); color: var(--color-sun); border-block: 3px solid var(--color-ink); padding: .9rem 0; }
.marquee-item { font: 900 clamp(1.6rem, 3.5vw, 3rem) var(--font-rock); font-stretch: 125%; text-transform: uppercase; padding-right: 2rem; white-space: nowrap; }
.marquee-item i { color: var(--color-pink); font-style: normal; padding-left: 1.5rem; }

.story { padding: 8rem 0; }
.story-cols { display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; margin-top: 3rem; font-size: 1.15rem; max-width: 980px; }
.stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem; margin-top: 4rem; }
.stat { padding: 1.4rem; }
.stat-num { font: 900 clamp(2.6rem, 5vw, 4.6rem)/1 var(--font-rock); font-stretch: 62%; font-variant-numeric: tabular-nums; }
.stat-label { font: 900 1.1rem var(--font-rock); text-transform: uppercase; margin-top: .3rem; }
.stat-sub { font-size: .9rem; margin-top: .4rem; }
@media (max-width: 860px) { .story-cols { grid-template-columns: 1fr; gap: 1rem; } .stats { grid-template-columns: 1fr 1fr; } }

.bands { padding: 8rem 0 6rem; background: var(--color-cream); }
.band-list { margin-top: 3rem; border-top: 3px solid var(--color-ink); }
.band { position: relative; display: flex; align-items: baseline; gap: 1.5rem; padding: 1rem 5vw; border-bottom: 3px solid var(--color-ink); overflow: hidden; isolation: isolate; }
.band::before { content: ""; position: absolute; inset: 0; background: var(--c); z-index: -1; transform: scaleX(0); transform-origin: left; transition: transform .45s cubic-bezier(.2,.8,.2,1); }
.band:hover::before { transform: scaleX(1); }
.band-i { font: 700 .8rem var(--font-mono); }
.band-name { font: 900 clamp(2rem, 6vw, 5.4rem)/1 var(--font-rock); text-transform: uppercase; font-variation-settings: "wdth" 80; transition: font-variation-settings .45s cubic-bezier(.2,.8,.2,1); }
.band:hover .band-name { font-variation-settings: "wdth" 125; }
.band-meta { margin-left: auto; font-weight: 700; font-size: .9rem; text-align: right; }
.band--more .band-name { color: transparent; -webkit-text-stroke: 2px var(--color-ink); }
.tour { margin-top: 5rem; }
.tour-card { display: grid; grid-template-columns: 1.1fr 1fr; background: var(--color-grape); color: #fff; }
.tour-card img { width: 100%; height: 100%; object-fit: cover; border-right: 3px solid var(--color-ink); min-height: 280px; }
.tour-copy { padding: clamp(1.2rem, 3vw, 2.5rem); display: grid; gap: 1rem; align-content: center; }
.tour-tag { justify-self: start; background: var(--color-sun); color: var(--color-ink); border: 3px solid var(--color-ink); font: 900 .8rem var(--font-rock); text-transform: uppercase; padding: .3rem .6rem; rotate: -3deg; }
.tour-title { font: 900 clamp(1.8rem, 3.4vw, 3rem)/.95 var(--font-rock); text-transform: uppercase; }
@media (max-width: 767px) { .tour-card { grid-template-columns: 1fr; } .tour-card img { border-right: 0; border-bottom: 3px solid var(--color-ink); } .band { flex-wrap: wrap; gap: .3rem 1rem; } .band-meta { margin-left: 0; text-align: left; flex-basis: 100%; } }

.know { padding: 8rem 0; background: var(--color-sky); border-block: 3px solid var(--color-ink); }
.know .h2 mark { line-height: 1.05; }
.know-lede { max-width: 60ch; margin-top: 2rem; font-size: 1.2rem; font-weight: 500; }
.skills { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem; margin-top: 4rem; }
.skill { background: #fff; padding: 1.4rem; display: flex; flex-direction: column; gap: .8rem; position: relative; }
.skill-tab { position: absolute; top: -1rem; left: 1rem; border: 3px solid var(--color-ink); padding: .1rem .5rem; font: 900 .9rem var(--font-mono); }
.skill-title { font: 900 1.7rem var(--font-rock); text-transform: uppercase; margin-top: .6rem; }
.skill-chips { display: flex; flex-wrap: wrap; gap: .4rem; margin-top: auto; padding-top: .6rem; }
.skill-chips li { border: 2px solid var(--color-ink); border-radius: 999px; padding: .15rem .6rem; font-size: .78rem; font-weight: 700; }
@media (max-width: 1000px) { .skills { grid-template-columns: 1fr 1fr; } }
@media (max-width: 600px) { .skills { grid-template-columns: 1fr; } }

.vids { padding: 8rem 0; }
.vid-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 2.5rem; margin-top: 3rem; }
.vid { background: var(--color-sun); padding: .6rem; }
.vid :deep(img) { filter: saturate(1.2) contrast(1.05); }
.vid-play { position: absolute; left: 50%; top: 50%; translate: -50% -50%; width: 4.5rem; aspect-ratio: 1; display: grid; place-items: center; border-radius: 50%; background: var(--color-pink); border: 3px solid var(--color-ink); box-shadow: 4px 4px 0 var(--color-ink); font-size: 1.4rem; transition: scale .2s; }
.vid:hover .vid-play { scale: 1.12; }
.vid figcaption { padding: .7rem .2rem .2rem; font-weight: 600; }
.vid figcaption b { font-family: var(--font-rock); background: var(--color-ink); color: var(--color-sun); padding: 0 .35rem; margin-right: .4rem; }
@media (max-width: 767px) { .vid-grid { grid-template-columns: 1fr; } }

.contact { padding: 8rem 0; background: var(--color-pink); border-top: 3px solid var(--color-ink); }
.contact-grid { display: grid; grid-template-columns: 1fr 1.3fr; gap: 4rem; }
.contact-lede { margin-top: 1.5rem; font-size: 1.15rem; font-weight: 600; max-width: 32ch; }
@media (max-width: 860px) { .contact-grid { grid-template-columns: 1fr; gap: 2rem; } }

.foot { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 1rem; padding: 2rem 5vw; background: var(--color-ink); color: var(--color-cream); font: 800 .85rem var(--font-rock); text-transform: uppercase; }
.foot a:hover { color: var(--color-sun); }
</style>
