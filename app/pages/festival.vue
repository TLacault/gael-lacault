<script setup lang="ts">
import gsap from 'gsap'
import { bands, CONTACT, festivalVideos } from '~/data/content'

useHead({ title: 'Bouliac On The Rock · Gaël Lacault', htmlAttrs: { style: '--sb-thumb:#d62a2f;--sb-track:#120d0b' } })

const root = ref<HTMLElement>()

const stats = [
  { n: 16, suffix: '', label: 'éditions', sub: '2009 → 2024' },
  { n: 7000, suffix: '+', label: 'entrées', sub: 'sur une journée' },
  { n: 600, suffix: '+', label: 'voitures US', sub: 'de toute la France' },
  { n: 60, suffix: '+', label: 'groupes', sub: 'France, Europe, USA, Australie' },
]

const skills = [
  { title: 'Équipes', tone: 'red', text: 'Recruter, briefer et faire tourner une équipe de bénévoles le jour J : accueil, parking, buvette, scène, sécurité.', chips: ['bénévoles', 'planning', 'sécurité', 'buvette'] },
  { title: 'Communication', tone: 'teal', text: 'Affiches, presse, radio, réseaux sociaux, partenaires et mairie : faire venir le public, année après année.', chips: ['affiches', 'presse', 'radio', 'mairie'] },
  { title: 'Préparation', tone: 'gold', text: 'Un an de préparation pour une journée : autorisations, technique son et lumière, plan du site, prestataires.', chips: ['J-365', 'autorisations', 'technique', 'plan du site'] },
  { title: 'Réseau', tone: 'navy', text: 'Des contacts déjà là : groupes, tourneurs, clubs auto, exposants, sponsors, animateurs radio. Il sait qui appeler.', chips: ['groupes', 'tourneurs', 'clubs auto', 'sponsors'] },
]

useGsap(root, (mm) => {
  mm.add(MOTION_OK, () => {
    const fine = matchMedia('(pointer: fine)').matches

    // Signature: the hero is a poster pulled apart into depth. Each floating piece (guitars, cars, mic)
    // sits on its own plane: it follows the pointer by its depth, drifts with scroll by its depth,
    // and when nobody touches anything an autopilot pointer keeps the scene swaying.
    const floats = gsap.utils.toArray<HTMLElement>('[data-depth]')
    const movers = floats.map((el) => {
      const d = Number(el.dataset.depth)
      const inner = el.firstElementChild as HTMLElement
      // scroll plane
      gsap.fromTo(el, { y: 0 }, { y: () => -d * innerHeight * 0.35, ease: 'none', scrollTrigger: { trigger: el.closest('section'), start: 'top top', end: 'bottom top', scrub: true, invalidateOnRefresh: true } })
      return { d, x: gsap.quickTo(inner, 'x', { duration: 1.2, ease: 'power3' }), y: gsap.quickTo(inner, 'y', { duration: 1.2, ease: 'power3' }) }
    })
    let px = 0, py = 0, last = -1e4
    const onMove = (e: PointerEvent) => { px = e.clientX / innerWidth - 0.5; py = e.clientY / innerHeight - 0.5; last = performance.now() }
    const tick = () => {
      const now = performance.now()
      let x = px, y = py
      if (!fine || now - last > 2500) { x = Math.sin(now / 2200) * 0.35; y = Math.cos(now / 1700) * 0.25 }
      movers.forEach(m => { m.x(x * m.d * -60); m.y(y * m.d * -40) })
    }
    addEventListener('pointermove', onMove, { passive: true })
    gsap.ticker.add(tick)

    // hero background pushes in, title lifts away
    gsap.to('.hero-bg img', { scale: 1.15, yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } })
    gsap.to('.hero-logo', { yPercent: -40, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'center center', end: 'bottom top', scrub: true } })
    // the hot rod crosses the story section as you read it
    gsap.fromTo('.hotrod', { xPercent: -120 }, { xPercent: () => (innerWidth / (document.querySelector('.hotrod') as HTMLElement).offsetWidth) * 100 + 20, ease: 'none', scrollTrigger: { trigger: '.story', start: 'top 70%', end: 'bottom 30%', scrub: 0.6, invalidateOnRefresh: true } })
    // background planes
    gsap.utils.toArray<HTMLElement>('.plx').forEach((el) => {
      gsap.fromTo(el, { yPercent: -10 }, { yPercent: 10, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } })
    })
    // counters
    gsap.utils.toArray<HTMLElement>('.stat-n').forEach((el) => {
      const n = Number(el.dataset.n)
      const o = { v: 0 }
      gsap.to(o, { v: n, ease: 'power2.out', scrollTrigger: { trigger: el, ...REVEAL }, onUpdate: () => (el.textContent = Math.round(o.v).toLocaleString('fr-FR')) })
    })
    gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
      gsap.fromTo(el, { y: 60, opacity: 0, rotate: Number(el.dataset.reveal || 0) }, { y: 0, opacity: 1, rotate: 0, ease: 'power2.out', scrollTrigger: { trigger: el, ...REVEAL } })
    })
    gsap.utils.toArray<HTMLElement>('.band').forEach((el) => {
      gsap.fromTo(el, { opacity: 0, y: 40 }, { opacity: 1, y: 0, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'clamp(top 92%)', end: 'clamp(top 70%)', scrub: 0.5 } })
    })
    return () => { gsap.ticker.remove(tick); removeEventListener('pointermove', onMove) }
  })
})
</script>

<template>
  <div ref="root" class="rock">
    <header class="nav">
      <NuxtLink to="/" class="nav-home"><span class="neon" style="--glow: var(--color-red)">Gaël Lacault</span></NuxtLink>
      <nav class="nav-links" aria-label="Sections">
        <a href="#histoire">Histoire</a><a href="#affiches">Affiches</a><a href="#groupes">Groupes</a><a href="#savoir-faire">Savoir-faire</a><a href="#contact">Contact</a>
      </nav>
      <NuxtLink to="/jeet-kune-do" class="nav-other">Jeet Kune Do →</NuxtLink>
    </header>

    <!-- HERO -->
    <section class="hero section grain">
      <div class="hero-bg" aria-hidden="true"><img src="/img/bg/f57.webp" alt=""></div>
      <div class="hero-shade" aria-hidden="true" />

      <div class="fl fl-lp" data-depth="0.9" aria-hidden="true"><img src="/img/fx/les-paul.webp" alt=""></div>
      <div class="fl fl-v" data-depth="1.2" aria-hidden="true"><img src="/img/fx/flying-v.webp" alt=""></div>
      <div class="fl fl-mic" data-depth="0.5" aria-hidden="true"><img src="/img/fx/mic.webp" alt=""></div>

      <div class="hero-logo">
        <p class="hero-kick"><span class="stars">★★★</span> Concerts & expo voitures USA <span class="stars">★★★</span></p>
        <h1 class="hero-title">
          <span class="hero-script neon neon-on">Bouliac</span>
          <span class="hero-block">On The Rock</span>
        </h1>
        <p class="hero-dates">2009 – 2024 · 16 éditions · Bouliac, Gironde</p>
      </div>

      <div class="fl fl-charger" data-depth="1.6" aria-hidden="true"><img src="/img/fx/charger.webp" alt=""></div>
      <div class="fl fl-camaro" data-depth="1.3" aria-hidden="true"><img src="/img/fx/camaro.webp" alt=""></div>

      <figure class="hero-founder">
        <img src="/img/bg/gael-charger.webp" alt="Gaël Lacault devant une Dodge Charger au festival">
        <figcaption><b>Gaël Lacault</b>fondateur & organisateur</figcaption>
      </figure>
      <FxScrollCue class="hero-cue" label="Monter le son" />
    </section>

    <FxVelocityMarquee class="marquee" :speed="70">
      <span v-for="w in ['American cars', 'Rock’n’roll', 'Bouliac', 'Chrome & décibels', 'Live', 'Since 2009']" :key="w" class="marquee-item">{{ w }} <i aria-hidden="true">★</i></span>
    </FxVelocityMarquee>

    <!-- STORY -->
    <section id="histoire" class="story section grain">
      <div class="story-bg" aria-hidden="true"><img class="plx" src="/img/bg/f11.webp" alt=""></div>
      <div class="wrap story-grid">
        <div class="story-card" data-reveal="-2">
          <p class="kick">L’histoire</p>
          <h2 class="h2">Trois potes,<br>des V8 <span class="neon">& du rock</span></h2>
          <p>En 2009, c’est un rassemblement de passionnés : trois amateurs de rock, leurs voitures américaines et le parking du stade de Bouliac. Un groupe, des barbecues, des chromes au soleil.</p>
          <p>Chaque année, Gaël voit plus grand : une vraie scène, des têtes d’affiche, Francis Zegut au micro, des clubs auto de toute la France. Le festival devient le rendez-vous rock de la rentrée en Gironde, jusqu’à figurer sur la tournée de groupes internationaux.</p>
        </div>
        <figure class="story-photo" data-reveal="3">
          <img src="/img/bg/gael-charger-wide.webp" alt="Gaël Lacault et une Dodge Charger noire sur le parking du festival" loading="lazy">
          <figcaption>Gaël et sa Charger, sur le parking du stade</figcaption>
        </figure>
      </div>
      <div class="hotrod" aria-hidden="true"><img src="/img/fx/hotrod.webp" alt=""></div>
    </section>

    <!-- NUMBERS -->
    <section class="numbers section grain">
      <div class="numbers-bg" aria-hidden="true"><img class="plx" src="/img/bg/f86.webp" alt=""></div>
      <div class="wrap">
        <div class="stats">
          <div v-for="s in stats" :key="s.label" class="stat" data-reveal>
            <p class="stat-num"><span class="stat-n" :data-n="s.n">{{ s.n.toLocaleString('fr-FR') }}</span>{{ s.suffix }}</p>
            <p class="stat-label neon" style="--glow: var(--color-red)">{{ s.label }}</p>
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
    <section id="groupes" class="bands section grain">
      <div class="bands-bg" aria-hidden="true"><img class="plx" src="/img/bg/f82.webp" alt=""></div>
      <div class="fl fl-explorer" data-depth="0.8" aria-hidden="true"><img src="/img/fx/explorer.webp" alt=""></div>
      <div class="wrap">
        <p class="kick">Sur scène</p>
        <h2 class="h2">Ils ont joué<br>à <span class="neon">Bouliac</span></h2>
      </div>
      <ul class="band-list wrap">
        <li v-for="b in bands" :key="b.name" class="band" :class="{ star: b.star }">
          <span class="band-name">{{ b.name }}</span>
          <span class="band-meta">{{ b.tag }}<b>{{ b.year }}</b></span>
        </li>
        <li class="band band--more"><span class="band-name">+ des dizaines d’autres</span></li>
      </ul>

      <div class="wrap tour" data-reveal="-1">
        <img src="/img/botr/lEHXtgGmCtM.webp" alt="Electric Mary sur la scène de Bouliac On The Rock, 2023" loading="lazy">
        <div class="tour-copy">
          <p class="tour-stamp">Date officielle de tournée</p>
          <p class="tour-title">Electric Mary,<br><span class="neon" style="--glow: var(--color-gold)">de Melbourne à Bouliac</span></p>
          <p>Le groupe de power rock australien a inscrit Bouliac On The Rock comme date officielle de sa tournée européenne en 2023, avec The Mercury Riots venus de Los Angeles. Un festival de village sur la carte d’une tournée internationale : c’est le réseau que Gaël a construit.</p>
        </div>
      </div>
    </section>

    <!-- KNOW-HOW -->
    <section id="savoir-faire" class="know section">
      <span class="know-stripes" aria-hidden="true" />
      <div class="fl fl-strat" data-depth="0.7" aria-hidden="true"><img src="/img/fx/strat.webp" alt=""></div>
      <div class="wrap">
        <p class="kick kick--dark">Au-delà des voitures et du rock</p>
        <h2 class="h2 h2--dark">Votre événement,<br>par quelqu’un qui l’a <span class="script-red">fait 16 fois</span></h2>
        <p class="know-lede" data-reveal>Concert, salon, rassemblement, fête de ville, événement d’entreprise : Gaël met à votre service quinze ans d’organisation, une équipe qui sait tenir une journée de plusieurs milliers de personnes, et le carnet d’adresses qui va avec.</p>
        <div class="passes">
          <article v-for="(s, i) in skills" :key="s.title" class="pass" :class="`t-${s.tone}`" :data-reveal="[-3, 2, -2, 3][i]">
            <span class="pass-hole" aria-hidden="true" />
            <p class="pass-head"><span>All access</span><span>0{{ i + 1 }}</span></p>
            <h3 class="pass-title">{{ s.title }}</h3>
            <p class="pass-text">{{ s.text }}</p>
            <ul class="pass-chips"><li v-for="c in s.chips" :key="c">{{ c }}</li></ul>
          </article>
        </div>
      </div>
      <div class="fl fl-mustang" data-depth="0.6" aria-hidden="true"><img src="/img/fx/mustang.webp" alt=""></div>
    </section>

    <!-- VIDEOS -->
    <section class="vids section">
      <div class="wrap">
        <p class="kick">En images</p>
        <h2 class="h2">Le son <span class="neon">et l’image</span></h2>
        <div class="vid-grid">
          <figure v-for="(v, i) in festivalVideos" :key="v.id" class="vid" :data-reveal="i % 2 ? 2 : -2">
            <YtFacade :id="v.id" :title="v.title">
              <span class="vid-play" aria-hidden="true" />
            </YtFacade>
            <figcaption><b>{{ v.year }}</b> {{ v.title }}</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <!-- CONTACT -->
    <section id="contact" class="contact section grain">
      <div class="contact-bg" aria-hidden="true"><img class="plx" src="/img/bg/f87.webp" alt=""></div>
      <div class="wrap contact-grid">
        <div>
          <p class="kick">Contact</p>
          <h2 class="h2">Un événement<br><span class="neon">en tête ?</span></h2>
          <p class="contact-lede">Une idée, une date, un lieu suffisent pour commencer. Gaël répond en français comme en anglais.</p>
          <ul class="direct">
            <li><span>Email</span><a :href="`mailto:${CONTACT.email}`">{{ CONTACT.email }}</a></li>
            <li><span>France</span><a :href="CONTACT.phoneFr.href">{{ CONTACT.phoneFr.label }}</a></li>
            <li><span>USA</span><a :href="CONTACT.phoneUs.href">{{ CONTACT.phoneUs.label }}</a></li>
          </ul>
        </div>
        <div class="contact-card"><ContactForm variant="rock" subject="Événement" /></div>
      </div>
    </section>

    <footer class="foot">
      <span>© Gaël Lacault · Association Bouliac On The Rock</span>
      <NuxtLink to="/jeet-kune-do">L’autre facette : Jeet Kune Do →</NuxtLink>
      <p class="credits">Guitares et micro : Wikimedia Commons, Anil Öztas (CC BY 4.0), Auge=mit (CC BY-SA 4.0), Porius (CC BY 3.0), ZngZng (domaine public), Holger Ellgaard (CC BY-SA 3.0). Photos du festival : archives vidéo de l’événement.</p>
    </footer>
  </div>
</template>

<style scoped>
.rock { background: var(--color-ink); color: var(--color-cream); font-family: var(--font-sans); }
.wrap { width: min(1240px, 90vw); margin-inline: auto; position: relative; z-index: 2; }
.kick { font: 800 .8rem var(--font-rock); letter-spacing: .3em; text-transform: uppercase; color: var(--color-gold); margin-bottom: 1rem; }
.kick--dark { color: var(--color-red); }
.h2 { font: 900 clamp(2.6rem, 6.4vw, 6rem)/.9 var(--font-rock); font-stretch: 70%; text-transform: uppercase; letter-spacing: -.005em; }
.h2 .neon { text-transform: none; font-weight: 400; font-size: 1.15em; letter-spacing: 0; line-height: .8; }
.h2--dark { color: var(--color-ink); }
.script-red { font: 400 1.15em/.8 var(--font-script); text-transform: none; color: var(--color-red); }
.h3 { font: 900 1.6rem var(--font-rock); font-stretch: 70%; text-transform: uppercase; letter-spacing: .05em; margin: 5rem 0 1.5rem; }
.section { position: relative; overflow: hidden; }
.plx { position: absolute; inset: -12% 0; width: 100%; height: 124%; object-fit: cover; }

.nav { position: fixed; z-index: 50; top: 0; left: 0; right: 0; display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: 1rem 5vw; font: 800 .75rem var(--font-rock); letter-spacing: .18em; text-transform: uppercase; background: linear-gradient(rgb(18 13 11 / .85), transparent); }
.nav-home { font-size: 1.6rem; letter-spacing: 0; text-transform: none; }
.nav-links { display: flex; gap: 1.8rem; }
.nav-links a { transition: color .2s; } .nav-links a:hover { color: var(--color-gold); }
.nav-other { border: 1px solid var(--color-gold); color: var(--color-gold); padding: .55rem 1rem; border-radius: 999px; transition: background .2s, color .2s; }
.nav-other:hover { background: var(--color-gold); color: var(--color-ink); }
@media (max-width: 860px) { .nav-links { display: none; } }

/* HERO */
.hero { min-height: 100dvh; display: grid; place-items: center; text-align: center; }
.hero-bg { position: absolute; inset: 0; }
.hero-bg img { width: 100%; height: 100%; object-fit: cover; filter: saturate(1.1) contrast(1.05); }
.hero-shade { position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 45%, rgb(18 13 11 / .55), rgb(18 13 11 / .9) 75%), linear-gradient(to top, var(--color-ink), transparent 40%); }
.hero-logo { position: relative; z-index: 3; padding: 0 5vw; }
.hero-kick { font: 800 clamp(.7rem, 1vw, .9rem) var(--font-rock); letter-spacing: .3em; text-transform: uppercase; animation: rise 1s cubic-bezier(.2,.8,.2,1) both .1s; }
.hero-title { display: grid; justify-items: center; }
.hero-script { font-size: clamp(5.5rem, 17vw, 17rem); line-height: .9; rotate: -6deg; padding: 0 .1em; }
.hero-block { margin-top: -.2em; font: 900 clamp(2rem, 6vw, 5.8rem)/1 var(--font-rock); font-stretch: 125%; text-transform: uppercase; letter-spacing: .06em; color: var(--color-gold); text-shadow: 0 3px 0 #8d5b12, 0 10px 30px rgb(0 0 0 / .6); animation: rise 1s cubic-bezier(.2,.8,.2,1) both .6s; }
.hero-dates { margin-top: 1.4rem; font-weight: 600; letter-spacing: .06em; animation: rise 1s cubic-bezier(.2,.8,.2,1) both .8s; }
@keyframes rise { from { opacity: 0; translate: 0 30px; } }

.fl { position: absolute; pointer-events: none; will-change: transform; }
.fl img { display: block; width: 100%; filter: drop-shadow(0 30px 30px rgb(0 0 0 / .55)); animation: bob 7s ease-in-out infinite; }
@keyframes bob { 50% { translate: 0 -12px; rotate: 1.5deg; } }
.fl-lp { left: 4vw; top: 14vh; width: clamp(110px, 13vw, 220px); rotate: -24deg; z-index: 2; }
.fl-v { right: 5vw; top: 10vh; width: clamp(110px, 13vw, 210px); rotate: 22deg; z-index: 2; }
.fl-v img { animation-delay: -2s; }
.fl-mic { right: 22vw; top: 8vh; width: clamp(50px, 5vw, 90px); rotate: 14deg; z-index: 1; opacity: .9; }
.fl-mic img { animation-delay: -4s; }
.fl-charger { left: -4vw; bottom: 2vh; width: clamp(260px, 36vw, 620px); z-index: 4; }
.fl-camaro { right: -3vw; bottom: 8vh; width: clamp(200px, 28vw, 480px); z-index: 2; }
.fl-camaro img { animation-delay: -3s; transform: scaleX(-1); }
.hero-founder { position: absolute; z-index: 5; right: 5vw; bottom: 4vh; display: flex; align-items: center; gap: .8rem; text-align: left; background: rgb(18 13 11 / .7); backdrop-filter: blur(8px); padding: .5rem 1rem .5rem .5rem; border-radius: 999px; border: 1px solid rgb(243 230 207 / .15); font-size: .8rem; }
.hero-founder img { width: 46px; height: 46px; border-radius: 50%; object-fit: cover; object-position: 60% 30%; }
.hero-founder b { display: block; font: 800 .95rem var(--font-rock); text-transform: uppercase; color: var(--color-gold); }
.hero-cue { position: absolute; bottom: 2rem; left: 50%; translate: -50% 0; z-index: 5; --accent: var(--color-red); }
@media (max-width: 767px) {
  .fl-lp { top: 12vh; left: -2vw; } .fl-v { top: 9vh; right: -2vw; } .fl-mic { display: none; }
  .fl-charger { width: 80vw; bottom: 12vh; } .fl-camaro { display: none; }
  .hero-founder { right: auto; left: 50%; translate: -50% 0; bottom: 3vh; } .hero-cue { display: none; }
}

.marquee { position: relative; z-index: 3; background: var(--color-red); color: var(--color-cream); padding: .9rem 0; }
.marquee-item { font: 900 clamp(1.4rem, 3vw, 2.6rem) var(--font-rock); font-stretch: 70%; text-transform: uppercase; letter-spacing: .04em; padding-right: 2rem; white-space: nowrap; }
.marquee-item i { color: var(--color-gold); font-style: normal; padding-left: 1.5rem; }

/* STORY */
.story { padding: 9rem 0 14rem; }
.story-bg, .numbers-bg, .bands-bg, .contact-bg { position: absolute; inset: 0; overflow: hidden; }
.story-bg img { filter: brightness(.35) saturate(.9) sepia(.2); }
.story-grid { display: grid; grid-template-columns: 1.1fr .9fr; gap: 5vw; align-items: center; }
.story-card { background: var(--color-cream); color: var(--color-ink); padding: clamp(1.5rem, 4vw, 3.5rem); border-radius: 4px; box-shadow: 0 40px 80px -30px rgb(0 0 0 / .8); position: relative; }
.story-card::before, .story-card::after { content: ""; position: absolute; top: 50%; width: 28px; height: 28px; border-radius: 50%; background: var(--color-ink); translate: 0 -50%; }
.story-card::before { left: -14px; } .story-card::after { right: -14px; }
.story-card .kick { color: var(--color-red); }
.story-card .h2 { font-size: clamp(2.4rem, 5vw, 4.6rem); }
.story-card .h2 .neon { color: var(--color-red); text-shadow: none; }
.story-card p:not(.kick):not(.h2) { margin-top: 1.2rem; font-size: 1.08rem; line-height: 1.6; }
.story-photo { rotate: 3deg; background: #fff; padding: .7rem .7rem 0; box-shadow: 0 40px 80px -30px rgb(0 0 0 / .9); }
.story-photo img { aspect-ratio: 4/3; width: 100%; object-fit: cover; }
.story-photo figcaption { color: var(--color-ink); font: 400 1.5rem var(--font-script); padding: .4rem .2rem .6rem; }
.hotrod { position: absolute; left: 0; bottom: 2rem; z-index: 3; width: clamp(200px, 24vw, 380px); }
.hotrod img { width: 100%; filter: drop-shadow(0 18px 14px rgb(0 0 0 / .6)); }
@media (max-width: 860px) { .story-grid { grid-template-columns: 1fr; } .story-photo { width: 85%; justify-self: end; } }

/* NUMBERS */
.numbers { padding: 8rem 0; }
.numbers-bg img { filter: brightness(.18) saturate(.8); }
.stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 2rem; }
.stat { text-align: center; padding: 1rem; border-top: 1px solid rgb(243 230 207 / .2); }
.stat-num { font: 900 clamp(3rem, 6vw, 5.6rem)/1 var(--font-rock); font-stretch: 62%; color: var(--color-cream); font-variant-numeric: tabular-nums; background: linear-gradient(#fff, #c9ccd1 55%, #8b8f96 56%, #e8e9ec); -webkit-background-clip: text; background-clip: text; color: transparent; }
.stat-label { font-size: clamp(1.8rem, 2.6vw, 2.4rem); margin-top: .2rem; }
.stat-sub { font-size: .85rem; opacity: .7; margin-top: .3rem; }
@media (max-width: 860px) { .stats { grid-template-columns: 1fr 1fr; } }

/* BANDS */
.bands { padding: 9rem 0 8rem; }
.bands-bg img { filter: brightness(.28) saturate(1.1); }
.bands-bg::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, var(--color-ink) 15%, transparent 70%); }
.fl-explorer { right: 4vw; top: 12rem; width: clamp(120px, 14vw, 230px); rotate: 18deg; z-index: 2; }
.band-list { margin-top: 3rem; }
.band { display: flex; align-items: baseline; justify-content: space-between; gap: 1.5rem; padding: .7rem 0; border-bottom: 1px solid rgb(243 230 207 / .15); max-width: 70%; position: relative; }
.band-name { font: 900 clamp(1.8rem, 4.4vw, 3.8rem)/1 var(--font-rock); font-stretch: 70%; text-transform: uppercase; transition: color .25s, translate .35s cubic-bezier(.2,.8,.2,1); }
.band:hover .band-name { color: var(--color-gold); translate: .4em 0; }
.band.star .band-name { color: var(--color-gold); }
.band-meta { display: flex; gap: 1rem; align-items: baseline; font-size: .85rem; opacity: .75; text-align: right; white-space: nowrap; }
.band-meta b { font: 800 .85rem var(--font-mono); color: var(--color-red); }
.band--more .band-name { font-family: var(--font-script); font-weight: 400; text-transform: none; color: var(--color-cream); opacity: .7; }
.tour { margin-top: 6rem; display: grid; grid-template-columns: 1.1fr 1fr; background: var(--color-ink); border: 1px solid rgb(243 230 207 / .15); border-radius: 6px; overflow: hidden; }
.tour img { width: 100%; height: 100%; object-fit: cover; min-height: 300px; }
.tour-copy { padding: clamp(1.5rem, 3vw, 3rem); display: grid; gap: 1rem; align-content: center; }
.tour-stamp { justify-self: start; border: 2px solid var(--color-red); color: var(--color-red); font: 900 .75rem var(--font-rock); letter-spacing: .2em; text-transform: uppercase; padding: .35rem .7rem; rotate: -4deg; border-radius: 4px; }
.tour-title { font: 900 clamp(2rem, 3.6vw, 3.2rem)/.95 var(--font-rock); font-stretch: 70%; text-transform: uppercase; }
.tour-title .neon { font-weight: 400; text-transform: none; font-size: 1.1em; }
@media (max-width: 860px) { .band { max-width: none; } .band-meta { display: none; } .fl-explorer { display: none; } .tour { grid-template-columns: 1fr; } }

/* KNOW-HOW */
.know { padding: 9rem 0 14rem; background: var(--color-cream); color: var(--color-ink); }
.know-stripes { position: absolute; top: 0; bottom: 0; right: 9vw; width: 7vw; background: linear-gradient(90deg, var(--color-gold) 0 42%, transparent 42% 58%, var(--color-red) 58%); opacity: .9; }
.fl-strat { right: 7vw; top: 6rem; width: clamp(90px, 9vw, 150px); rotate: -14deg; z-index: 2; }
.fl-mustang { left: 4vw; bottom: 2rem; width: clamp(240px, 30vw, 460px); z-index: 2; }
.know-lede { max-width: 58ch; margin-top: 2rem; font-size: 1.15rem; line-height: 1.6; }
.passes { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem; margin-top: 4rem; max-width: 88%; }
.pass { --t: var(--color-red); position: relative; background: #fff; border-radius: 10px; padding: 0 1.3rem 1.4rem; box-shadow: 0 24px 50px -24px rgb(18 13 11 / .5); display: flex; flex-direction: column; gap: .8rem; overflow: hidden; transition: translate .3s cubic-bezier(.2,.8,.2,1), rotate .3s cubic-bezier(.2,.8,.2,1); }
.pass:hover { translate: 0 -6px; rotate: -1deg; }
.pass.t-teal { --t: var(--color-teal); } .pass.t-gold { --t: var(--color-gold); } .pass.t-navy { --t: var(--color-navy); }
.pass-hole { position: absolute; top: .9rem; left: 50%; translate: -50% 0; width: 2.4rem; height: .5rem; border-radius: 999px; background: var(--color-cream); box-shadow: inset 0 1px 2px rgb(0 0 0 / .3); z-index: 1; }
.pass-head { margin: 0 -1.3rem; padding: 2rem 1.3rem .7rem; background: var(--t); color: #fff; display: flex; justify-content: space-between; font: 900 .75rem var(--font-rock); letter-spacing: .25em; text-transform: uppercase; }
.pass-title { font: 900 2rem/1 var(--font-rock); font-stretch: 70%; text-transform: uppercase; margin-top: .4rem; }
.pass-text { font-size: .95rem; line-height: 1.5; }
.pass-chips { display: flex; flex-wrap: wrap; gap: .35rem; margin-top: auto; padding-top: .6rem; }
.pass-chips li { border: 1px solid color-mix(in oklab, var(--t) 60%, transparent); color: var(--color-ink); border-radius: 999px; padding: .15rem .6rem; font-size: .75rem; font-weight: 600; }
@media (max-width: 1100px) { .passes { grid-template-columns: 1fr 1fr; max-width: none; } .know-stripes, .fl-strat { opacity: .25; } }
@media (max-width: 600px) { .passes { grid-template-columns: 1fr; } .fl-mustang { width: 70vw; } }

/* VIDEOS */
.vids { padding: 9rem 0; background: var(--color-tar); }
.vid-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-top: 3rem; }
.vid { border-radius: 6px; overflow: hidden; background: var(--color-ink); }
.vid :deep(img) { filter: saturate(1.1) brightness(.8); }
.vid-play { position: absolute; left: 50%; top: 50%; translate: -50% -50%; width: 4.6rem; aspect-ratio: 1; border-radius: 50%; background: var(--color-red); box-shadow: 0 0 30px rgb(214 42 47 / .6); transition: scale .25s; }
.vid-play::after { content: ""; position: absolute; left: 55%; top: 50%; translate: -50% -50%; border-left: 16px solid var(--color-cream); border-block: 10px solid transparent; }
.vid:hover .vid-play { scale: 1.12; }
.vid figcaption { padding: .9rem 1rem; font-weight: 600; }
.vid figcaption b { font-family: var(--font-rock); color: var(--color-gold); margin-right: .5rem; }
@media (max-width: 767px) { .vid-grid { grid-template-columns: 1fr; } }

/* CONTACT */
.contact { padding: 9rem 0; }
.contact-bg img { filter: brightness(.22) saturate(.9); }
.contact-grid { display: grid; grid-template-columns: 1fr 1.2fr; gap: 4rem; align-items: start; }
.contact-lede { margin-top: 1.5rem; font-size: 1.1rem; max-width: 34ch; opacity: .9; }
.direct { margin-top: 2.5rem; display: grid; gap: .9rem; }
.direct li { display: flex; gap: 1rem; align-items: baseline; }
.direct span { width: 4.5rem; font: 800 .7rem var(--font-rock); letter-spacing: .25em; text-transform: uppercase; color: var(--color-gold); }
.direct a { font-size: 1.15rem; font-weight: 600; transition: color .2s; }
.direct a:hover { color: var(--color-gold); }
.contact-card { background: var(--color-cream); color: var(--color-ink); padding: clamp(1.5rem, 3vw, 2.5rem); border-radius: 6px; box-shadow: 0 40px 80px -30px rgb(0 0 0 / .9); }
@media (max-width: 860px) { .contact-grid { grid-template-columns: 1fr; gap: 2.5rem; } }

.foot { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 1rem; padding: 2rem 5vw; background: var(--color-ink); font: 800 .75rem var(--font-rock); letter-spacing: .15em; text-transform: uppercase; border-top: 1px solid rgb(243 230 207 / .1); }
.foot a:hover { color: var(--color-gold); }
.credits { flex-basis: 100%; font: 400 .7rem var(--font-sans); letter-spacing: 0; text-transform: none; opacity: .45; }
</style>
