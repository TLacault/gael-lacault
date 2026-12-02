<script setup lang="ts">
import gsap from 'gsap'
import { bands, CONTACT, festivalVideos, SOCIAL } from '~/data/content'

const { t, tr, num, lang } = useLang()
const preview = ref<string | null>(null)
useHead({ title: 'Bouliac On The Rock · Gaël Lacault', htmlAttrs: { style: '--sb-thumb:#d62a2f;--sb-track:#120d0b' } })

const root = ref<HTMLElement>()

const stats = [
  { n: 16, suffix: '', label: { fr: 'éditions', en: 'editions' }, sub: { fr: '2009 → 2024', en: '2009 → 2024' } },
  { n: 7000, suffix: '+', label: { fr: 'entrées', en: 'visitors' }, sub: { fr: 'sur une journée', en: 'in a single day' } },
  { n: 600, suffix: '+', label: { fr: 'voitures US', en: 'US cars' }, sub: { fr: 'de toute la France', en: 'from all over France' } },
  { n: 60, suffix: '+', label: { fr: 'groupes', en: 'bands' }, sub: { fr: 'France, Europe, USA, Australie', en: 'France, Europe, USA, Australia' } },
]

const skills = [
  { title: { fr: 'Équipes', en: 'Teams' }, tone: 'red', text: { fr: 'Recruter, briefer et faire tourner une équipe de bénévoles le jour J : accueil, parking, buvette, scène, sécurité.', en: 'Recruit, brief and run a volunteer crew on the day: welcome desk, parking, bar, stage, security.' }, chips: { fr: ['bénévoles', 'planning', 'sécurité', 'buvette'], en: ['volunteers', 'scheduling', 'security', 'bar'] } },
  { title: { fr: 'Communication', en: 'Promotion' }, tone: 'teal', text: { fr: 'Affiches, presse, radio, réseaux sociaux, partenaires et mairie : faire venir le public, année après année.', en: 'Posters, press, radio, social media, partners and the town hall: bringing the crowd back, year after year.' }, chips: { fr: ['affiches', 'presse', 'radio', 'mairie'], en: ['posters', 'press', 'radio', 'town hall'] } },
  { title: { fr: 'Préparation', en: 'Planning' }, tone: 'gold', text: { fr: 'Un an de préparation pour une journée : autorisations, technique son et lumière, plan du site, prestataires.', en: 'A year of planning for one day: permits, sound and lights, site layout, suppliers.' }, chips: { fr: ['J-365', 'autorisations', 'technique', 'plan du site'], en: ['D-365', 'permits', 'production', 'site plan'] } },
  { title: { fr: 'Réseau', en: 'Network' }, tone: 'navy', text: { fr: 'Des contacts déjà là : groupes, tourneurs, clubs auto, exposants, sponsors, animateurs radio. Il sait qui appeler.', en: 'Contacts already in place: bands, tour promoters, car clubs, vendors, sponsors, radio hosts. He knows who to call.' }, chips: { fr: ['groupes', 'tourneurs', 'clubs auto', 'sponsors'], en: ['bands', 'promoters', 'car clubs', 'sponsors'] } },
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
      gsap.to(o, { v: n, ease: 'power2.out', scrollTrigger: { trigger: el, ...REVEAL }, onUpdate: () => (el.textContent = num(Math.round(o.v))) })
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
        <a href="#histoire">{{ t('Histoire', 'Story') }}</a><a href="#affiches">{{ t('Affiches', 'Posters') }}</a><a href="#groupes">{{ t('Groupes', 'Bands') }}</a><a href="#savoir-faire">{{ t('Savoir-faire', 'Know-how') }}</a><a href="#contact">Contact</a>
      </nav>
      <div class="nav-end">
        <LangSwitch class="nav-lang" />
        <NuxtLink to="/jeet-kune-do" class="nav-other"><span class="long">Jeet Kune Do</span><span class="short">JKD</span> →</NuxtLink>
      </div>
    </header>

    <!-- HERO -->
    <section class="hero section grain">
      <div class="hero-bg" aria-hidden="true"><img src="/img/bg/f57.webp" alt=""></div>
      <div class="hero-shade" aria-hidden="true" />

      <div class="fl fl-lp" data-depth="0.9" aria-hidden="true"><img src="/img/fx/les-paul.webp" alt=""></div>
      <div class="fl fl-v" data-depth="1.2" aria-hidden="true"><img src="/img/fx/flying-v.webp" alt=""></div>
      <div class="fl fl-mic" data-depth="0.5" aria-hidden="true"><img src="/img/fx/mic.webp" alt=""></div>

      <div class="hero-logo">
        <p class="hero-kick"><span class="stars">★★★</span> {{ t('Concerts & expo voitures USA', 'Live rock & American car show') }} <span class="stars">★★★</span></p>
        <h1 class="hero-title">
          <span class="hero-script neon neon-on">Bouliac</span>
          <span class="hero-block">On The Rock</span>
        </h1>
        <p class="hero-dates">2009 – 2024 · {{ t('16 éditions · Bouliac, Gironde', '16 editions · Bouliac, near Bordeaux, France') }}</p>
      </div>

      <div class="fl fl-charger" data-depth="1.6" aria-hidden="true"><img src="/img/fx/charger.webp" alt=""></div>
      <div class="fl fl-camaro" data-depth="1.3" aria-hidden="true"><img src="/img/fx/camaro.webp" alt=""></div>

      <figure class="hero-founder">
        <img src="/img/bg/gael-charger.webp" :alt="t('Gaël Lacault devant une Dodge Charger au festival', 'Gaël Lacault with a Dodge Charger at the festival')">
        <figcaption><b>Gaël Lacault</b>{{ t('fondateur & organisateur', 'founder & organiser') }}</figcaption>
      </figure>
      <FxScrollCue class="hero-cue" :label="t('Monter le son', 'Turn it up')" />
    </section>

    <FxVelocityMarquee class="marquee" :speed="70">
      <span v-for="w in ['American cars', 'Rock’n’roll', 'Bouliac', 'Chrome & décibels', 'Live', 'Since 2009']" :key="w" class="marquee-item">{{ w }} <i aria-hidden="true">★</i></span>
    </FxVelocityMarquee>

    <!-- STORY -->
    <section id="histoire" class="story section grain">
      <div class="story-bg" aria-hidden="true"><img class="plx" src="/img/bg/f11.webp" alt=""></div>
      <div class="wrap story-grid">
        <div class="story-card" data-reveal="-2">
          <p class="kick">{{ t('L’histoire', 'The story') }}</p>
          <h2 class="h2">{{ t('Trois potes,', 'Three friends,') }}<br>{{ t('des V8', 'some V8s') }} <span class="neon">{{ t('& du rock', '& rock') }}</span></h2>
          <p>{{ t('En 2009, c’est un rassemblement de passionnés : trois amateurs de rock, leurs voitures américaines et le parking du stade de Bouliac. Un groupe, des barbecues, des chromes au soleil.', 'In 2009 it’s a meet-up of enthusiasts: three rock fans, their American cars and the Bouliac stadium car park. One band, a few barbecues, chrome in the sun.') }}</p>
          <p>{{ t('Chaque année, Gaël voit plus grand : une vraie scène, des têtes d’affiche, Francis Zegut au micro, des clubs auto de toute la France. Le festival devient le rendez-vous rock de la rentrée en Gironde, jusqu’à figurer sur la tournée de groupes internationaux.', 'Every year Gaël thinks bigger: a real stage, headliners, radio legend Francis Zegut on the mic, car clubs from all over France. The festival becomes the region’s back-to-school rock event, and ends up on international bands’ tour schedules.') }}</p>
        </div>
        <figure class="story-photo" data-reveal="3">
          <img src="/img/bg/gael-charger-wide.webp" :alt="t('Gaël Lacault et une Dodge Charger noire sur le parking du festival', 'Gaël Lacault and a black Dodge Charger in the festival car park')" loading="lazy">
          <figcaption>{{ t('Gaël et sa Charger, sur le parking du stade', 'Gaël and the Charger, stadium car park') }}</figcaption>
        </figure>
      </div>
      <div class="hotrod" aria-hidden="true"><img src="/img/fx/hotrod.webp" alt=""></div>
    </section>

    <!-- NUMBERS -->
    <section class="numbers section grain">
      <div class="numbers-bg" aria-hidden="true"><img class="plx" src="/img/bg/f86.webp" alt=""></div>
      <div class="wrap">
        <div class="stats">
          <div v-for="s in stats" :key="s.n" class="stat" data-reveal>
            <p class="stat-num"><span class="stat-n" :data-n="s.n">{{ num(s.n) }}</span>{{ s.suffix }}</p>
            <p class="stat-label neon" style="--glow: var(--color-red)">{{ tr(s.label) }}</p>
            <p class="stat-sub">{{ tr(s.sub) }}</p>
          </div>
        </div>
        <h3 class="h3" data-reveal>{{ t('La courbe, édition par édition', 'Year by year') }}</h3>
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
        <p class="kick">{{ t('Sur scène', 'On stage') }}</p>
        <h2 class="h2">{{ t('Ils ont joué', 'They played') }}<br>{{ t('à', 'in') }} <span class="neon">Bouliac</span></h2>
      </div>
      <ul class="band-list wrap" @pointerleave="preview = null">
        <li v-for="b in bands" :key="b.name" class="band" :class="{ star: b.star }" @pointerenter="preview = b.img">
          <img class="band-thumb" :src="b.img" alt="" loading="lazy">
          <span class="band-name">{{ b.name }}</span>
          <span class="band-meta">{{ tr(b.tag) }}<b>{{ b.year }}</b></span>
        </li>
        <li class="band band--more" @pointerenter="preview = null"><span class="band-name">{{ t('+ des dizaines d’autres', '+ dozens more') }}</span></li>
      </ul>
      <HoverPreview :src="preview" tone="rock" />

      <div class="wrap tour" data-reveal="-1">
        <img src="/img/botr/lEHXtgGmCtM.webp" :alt="t('Electric Mary sur la scène de Bouliac On The Rock, 2023', 'Electric Mary on the Bouliac On The Rock stage, 2023')" loading="lazy">
        <div class="tour-copy">
          <p class="tour-stamp">{{ t('Date officielle de tournée', 'Official tour date') }}</p>
          <p class="tour-title">Electric Mary,<br><span class="neon" style="--glow: var(--color-gold)">{{ t('de Melbourne à Bouliac', 'from Melbourne to Bouliac') }}</span></p>
          <p>{{ t('Le groupe de power rock australien a inscrit Bouliac On The Rock comme date officielle de sa tournée européenne en 2023, avec The Mercury Riots venus de Los Angeles. Un festival de village sur la carte d’une tournée internationale : c’est le réseau que Gaël a construit.', 'The Australian power rock band made Bouliac On The Rock an official date of its 2023 European tour, sharing the bill with The Mercury Riots from Los Angeles. A village festival on an international tour map: that’s the network Gaël built.') }}</p>
        </div>
      </div>
    </section>

    <!-- KNOW-HOW -->
    <section id="savoir-faire" class="know section">
      <span class="know-stripes" aria-hidden="true" />
      <div class="fl fl-strat" data-depth="0.7" aria-hidden="true"><img src="/img/fx/strat.webp" alt=""></div>
      <div class="wrap">
        <p class="kick kick--dark">{{ t('Au-delà des voitures et du rock', 'Beyond cars and rock') }}</p>
        <h2 class="h2 h2--dark">{{ t('Votre événement,', 'Your event,') }}<br>{{ t('par quelqu’un qui l’a', 'run by someone who’s') }} <span class="script-red">{{ t('fait 16 fois', 'done it 16 times') }}</span></h2>
        <p class="know-lede" data-reveal>{{ t('Concert, salon, rassemblement, fête de ville, événement d’entreprise : Gaël met à votre service quinze ans d’organisation, une équipe qui sait tenir une journée de plusieurs milliers de personnes, et le carnet d’adresses qui va avec.', 'Concert, trade show, car meet, town fair, corporate event: Gaël brings fifteen years of organising, a crew that knows how to run a day for thousands of people, and the address book that goes with it.') }}</p>
        <div class="passes">
          <article v-for="(s, i) in skills" :key="i" class="pass" :class="`t-${s.tone}`" :data-reveal="[-3, 2, -2, 3][i]">
            <span class="pass-hole" aria-hidden="true" />
            <p class="pass-head"><span>All access</span><span>0{{ i + 1 }}</span></p>
            <h3 class="pass-title">{{ tr(s.title) }}</h3>
            <p class="pass-text">{{ tr(s.text) }}</p>
            <ul class="pass-chips"><li v-for="c in s.chips[lang]" :key="c">{{ c }}</li></ul>
          </article>
        </div>
      </div>
      <div class="fl fl-mustang" data-depth="0.6" aria-hidden="true"><img src="/img/fx/mustang.webp" alt=""></div>
    </section>

    <!-- VIDEOS -->
    <section class="vids section">
      <div class="wrap">
        <p class="kick">{{ t('En images', 'Watch') }}</p>
        <h2 class="h2">{{ t('Le son', 'Sound') }} <span class="neon">{{ t('et l’image', '& vision') }}</span></h2>
        <div class="vid-grid">
          <figure v-for="(v, i) in festivalVideos" :key="v.id" class="vid" :data-reveal="i % 2 ? 2 : -2">
            <YtFacade :id="v.id" :title="tr(v.title)">
              <span class="vid-play" aria-hidden="true" />
            </YtFacade>
            <figcaption><b>{{ v.year }}</b> {{ tr(v.title) }}</figcaption>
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
          <h2 class="h2">{{ t('Un événement', 'Got an event') }}<br><span class="neon">{{ t('en tête ?', 'in mind?') }}</span></h2>
          <p class="contact-lede">{{ t('Une idée, une date, un lieu suffisent pour commencer. Gaël répond en français comme en anglais.', 'An idea, a date and a place are enough to get started. Gaël answers in English or French.') }}</p>
          <ul class="direct">
            <li><span>Email</span><a :href="`mailto:${CONTACT.email}`">{{ CONTACT.email }}</a></li>
            <li><span>France</span><a :href="CONTACT.phoneFr.href">{{ CONTACT.phoneFr.label }}</a></li>
            <li><span>USA</span><a :href="CONTACT.phoneUs.href">{{ CONTACT.phoneUs.label }}</a></li>
          </ul>
          <p class="social">
            <a :href="SOCIAL.facebook" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4a21 21 0 0 0-2.4-.1c-2.3 0-3.9 1.4-3.9 4v2.2H7.7v3h2.6V21z"/></svg>Facebook</a>
            <a :href="SOCIAL.instagram" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 7.3a4.7 4.7 0 1 0 0 9.4 4.7 4.7 0 0 0 0-9.4Zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm6-7.9a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0ZM21 8.1c-.1-1.5-.4-2.8-1.5-3.9S17 2.8 15.5 2.7c-1.6-.1-6.4-.1-8 0-1.5.1-2.8.4-3.9 1.5S2.2 6.6 2.1 8.1c-.1 1.6-.1 6.4 0 8 .1 1.5.4 2.8 1.5 3.9s2.4 1.4 3.9 1.5c1.6.1 6.4.1 8 0 1.5-.1 2.8-.4 3.9-1.5s1.4-2.4 1.5-3.9c.1-1.6.1-6.4 0-8Zm-2 9.7a3.1 3.1 0 0 1-1.8 1.8c-1.2.5-4.1.4-5.2.4s-4 .1-5.2-.4a3.1 3.1 0 0 1-1.8-1.8c-.5-1.2-.4-4.1-.4-5.4s-.1-4.2.4-5.4A3.1 3.1 0 0 1 6.8 5c1.2-.5 4.1-.4 5.2-.4s4-.1 5.2.4A3.1 3.1 0 0 1 19 6.8c.5 1.2.4 4.1.4 5.4s.1 4.2-.4 5.4Z"/></svg>Instagram</a>
          </p>
        </div>
        <div class="contact-card"><ContactForm variant="rock" subject="Événement" /></div>
      </div>
    </section>

    <footer class="foot">
      <span>© Gaël Lacault · Association Bouliac On The Rock</span>
      <span class="foot-social"><a :href="SOCIAL.facebook" target="_blank" rel="noopener">Facebook</a><a :href="SOCIAL.instagram" target="_blank" rel="noopener">Instagram</a></span>
      <NuxtLink to="/jeet-kune-do">{{ t('L’autre facette : Jeet Kune Do →', 'The other side: Jeet Kune Do →') }}</NuxtLink>
      <p class="credits">{{ t('Guitares et micro : Wikimedia Commons', 'Guitars and mic: Wikimedia Commons') }}, Anil Öztas (CC BY 4.0), Auge=mit (CC BY-SA 4.0), Porius (CC BY 3.0), ZngZng ({{ t('domaine public', 'public domain') }}), Holger Ellgaard (CC BY-SA 3.0). {{ t('Photos du festival : archives vidéo de l’événement.', 'Festival photos: the event’s video archive.') }}</p>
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
.script-red { font: 400 1.15em/.8 var(--font-script); text-transform: none; color: var(--color-red); white-space: nowrap; }
.know .h2 { font-size: clamp(2.3rem, 5.2vw, 5rem); max-width: 80%; }
@media (max-width: 860px) { .know .h2 { max-width: none; } }
.h3 { font: 900 1.6rem var(--font-rock); font-stretch: 70%; text-transform: uppercase; letter-spacing: .05em; margin: 5rem 0 1.5rem; }
.section { position: relative; overflow: hidden; }
.plx { position: absolute; inset: -12% 0; width: 100%; height: 124%; object-fit: cover; }

.nav { position: fixed; z-index: 50; top: 0; left: 0; right: 0; display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: 1rem 5vw; font: 800 .75rem var(--font-rock); letter-spacing: .18em; text-transform: uppercase; background: linear-gradient(rgb(18 13 11 / .85), transparent); }
.nav-home { font-size: 1.6rem; letter-spacing: 0; text-transform: none; }
.nav-links { display: flex; gap: 1.8rem; }
.nav-links a { transition: color .2s; } .nav-links a:hover { color: var(--color-gold); }
.nav-end { display: flex; align-items: center; gap: .8rem; }
.nav-lang { color: var(--color-cream); --ls-on: var(--color-gold); --ls-on-text: var(--color-ink); }
.nav-other { white-space: nowrap; border: 1px solid var(--color-gold); color: var(--color-gold); padding: .55rem 1rem; border-radius: 999px; transition: background .2s, color .2s; }
.nav-other:hover { background: var(--color-gold); color: var(--color-ink); }
@media (max-width: 860px) { .nav-links { display: none; } }
.nav-home { white-space: nowrap; }
.nav-other .short { display: none; }
@media (max-width: 520px) { .nav-other .long { display: none; } .nav-other .short { display: inline; } .nav-end { gap: .5rem; } }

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
  /* phones: fewer, smaller props pushed to the edges so the logo breathes */
  .hero { padding: 5rem 0 9rem; }
  .hero-kick { font-size: .58rem; letter-spacing: .16em; }
  .hero-kick .stars { display: none; }
  .hero-script { font-size: 26vw; }
  .hero-block { font-size: 8vw; }
  .hero-dates { font-size: .8rem; margin-top: 1rem; }
  .fl-lp { top: 9vh; left: -7vw; width: 25vw; } .fl-v { top: 8vh; right: -6vw; width: 23vw; }
  .fl-mic, .fl-camaro { display: none; }
  .fl-charger { width: 66vw; left: -10vw; bottom: 3vh; }
  .hero-founder { right: 4vw; left: auto; translate: none; bottom: 4vh; padding: .3rem .8rem .3rem .3rem; font-size: .68rem; gap: .5rem; }
  .hero-founder img { width: 34px; height: 34px; }
  .hero-founder b { font-size: .75rem; white-space: nowrap; }
  .hero-cue { display: none; }
  .nav-home { font-size: 1.25rem; }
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
.band-thumb { display: none; }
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
@media (hover: none) { .band { align-items: center; } .band-thumb { display: block; order: 2; flex: none; width: 4.2rem; aspect-ratio: 4/3; object-fit: cover; border-radius: 3px; margin-left: auto; } }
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
.social { display: flex; flex-wrap: wrap; gap: .8rem; margin-top: 2rem; }
.social a { display: inline-flex; align-items: center; gap: .5rem; padding: .55rem 1rem .55rem .8rem; border: 1px solid rgb(243 230 207 / .3); border-radius: 999px; font: 800 .75rem var(--font-rock); letter-spacing: .15em; text-transform: uppercase; transition: background .2s, color .2s, border-color .2s; }
.social a:hover { background: var(--color-cream); color: var(--color-ink); border-color: var(--color-cream); }
.social svg { width: 1.1rem; height: 1.1rem; }
.foot-social { display: flex; gap: 1.5rem; }
.foot-social a:hover { color: var(--color-gold); }
.contact-card { background: var(--color-cream); color: var(--color-ink); padding: clamp(1.5rem, 3vw, 2.5rem); border-radius: 6px; box-shadow: 0 40px 80px -30px rgb(0 0 0 / .9); }
@media (max-width: 860px) { .contact-grid { grid-template-columns: 1fr; gap: 2.5rem; } }

.foot { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 1rem; padding: 2rem 5vw; background: var(--color-ink); font: 800 .75rem var(--font-rock); letter-spacing: .15em; text-transform: uppercase; border-top: 1px solid rgb(243 230 207 / .1); }
.foot a:hover { color: var(--color-gold); }
.credits { flex-basis: 100%; font: 400 .7rem var(--font-sans); letter-spacing: 0; text-transform: none; opacity: .45; }
</style>
