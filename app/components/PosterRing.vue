<script setup lang="ts">
import gsap from 'gsap'
import { posters } from '~/data/content'

// Signature of the festival side: every edition's poster hangs on a 3D carousel; scroll turns it,
// the pointer tilts it. Years without the real poster yet get a mock-up in the posters' own style.
// Reduced motion: a plain swipeable row.
const section = ref<HTMLElement>()
const ring = ref<HTMLElement>()
const active = ref(0)
const step = 360 / posters.length

useGsap(section, (mm) => {
  mm.add(MOTION_OK, () => {
    section.value!.classList.add('is-3d')
    const st = { rot: 0 }
    const tilt = gsap.quickTo(ring.value!, 'rotateX', { duration: 0.8, ease: 'power3' })
    const tween = gsap.to(st, {
      rot: -(posters.length - 1) * step,
      ease: 'none',
      scrollTrigger: { trigger: section.value, start: 'top top', end: () => `+=${innerHeight * 5}`, pin: true, scrub: 0.8 },
      onUpdate: () => {
        gsap.set(ring.value!, { rotateY: st.rot })
        active.value = Math.round(-st.rot / step) % posters.length
      },
    })
    const onMove = (e: PointerEvent) => tilt((e.clientY / innerHeight - 0.5) * -8)
    addEventListener('pointermove', onMove, { passive: true })
    return () => { removeEventListener('pointermove', onMove); tween.kill() }
  })
})
const cur = computed(() => posters[active.value]!)
const { t, tr } = useLang()
const ord = (n: number) => t(n === 1 ? 're' : 'e', n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th')
</script>

<template>
  <section ref="section" class="pr section grain" aria-labelledby="pr-title">
    <div class="pr-bg" aria-hidden="true" />
    <div class="pr-head">
      <div>
        <p class="pr-kick">{{ t('16 éditions, 16 affiches', '16 festivals, 16 posters') }}</p>
        <h2 id="pr-title" class="pr-title"><span class="neon">{{ t('Les affiches', 'The posters') }}</span></h2>
      </div>
      <p class="pr-now" aria-live="polite">
        <span class="pr-year">{{ cur.year }}</span>
        <span class="pr-meta">{{ cur.edition }}<sup>{{ ord(cur.edition) }}</sup> {{ t('édition', 'edition') }} · {{ cur.bands.join(' · ') }}</span>
      </p>
    </div>
    <div class="pr-stage">
      <div ref="ring" class="pr-ring">
        <article
          v-for="(p, i) in posters" :key="p.year" class="pr-poster" :class="[`t-${p.tone}`, { on: i === active }]"
          :style="{ '--i': i, '--step': `${step}deg` }"
        >
          <img v-if="p.img" class="pr-real" :src="p.img" :alt="`${t('Affiche de Bouliac On The Rock', 'Bouliac On The Rock poster')} ${p.year}`" loading="lazy">
          <template v-else>
            <span class="mk-stripes" aria-hidden="true" />
            <p class="mk-top"><span class="mk-ed">{{ p.edition }}<sup>{{ ord(p.edition) }}</sup><small>{{ t('édition', 'edition') }}</small></span><span class="mk-date">{{ tr(p.date) }} {{ p.year }}</span></p>
            <p class="mk-logo"><span class="mk-script">Bouliac</span><span class="mk-sub">on the Rock</span></p>
            <img class="mk-car" :src="`/img/fx/${p.car}.webp`" alt="" loading="lazy">
            <div class="mk-band">
              <p class="mk-stars">★ ★ ★ ★ ★ ★ ★ ★ ★</p>
              <p class="mk-line">{{ t('Concerts / Expo voitures USA', 'Concerts / US car show') }}</p>
              <p class="mk-bands">{{ p.bands.slice(0, 3).join(' · ') }}</p>
              <p class="mk-foot">{{ t('Parking stade · Bouliac bourg', 'Stadium car park · Bouliac') }}</p>
            </div>
          </template>
        </article>
      </div>
    </div>
    <p class="pr-hint">{{ t('Affiches originales : 2018, 2021, 2023. Les autres arrivent en HD.', 'Original posters: 2018, 2021, 2023. The rest are on their way in HD.') }}</p>
  </section>
</template>

<style scoped>
.pr { position: relative; background: var(--color-ink); color: var(--color-cream); padding: 6rem 0 3rem; overflow: hidden; }
.pr-bg { position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 60%, color-mix(in oklab, var(--color-red) 22%, transparent), transparent 60%), url(/img/bg/f16.webp) center/cover; filter: brightness(.22) saturate(.8); }
.pr-head { position: relative; z-index: 2; pointer-events: none; display: flex; justify-content: space-between; align-items: start; gap: 2rem; padding: 0 5vw; }
.pr-kick { font: 800 .8rem var(--font-rock); letter-spacing: .3em; text-transform: uppercase; color: var(--color-gold); }
.pr-title { font-size: clamp(3rem, 7vw, 6.5rem); line-height: 1; margin-top: .3rem; }
.pr-now { text-align: right; }
.pr-year { display: block; font: 900 clamp(3rem, 8vw, 7rem)/.85 var(--font-rock); font-stretch: 62%; color: var(--color-gold); font-variant-numeric: tabular-nums; }
.pr-meta { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; margin-top: .4rem; font-size: .85rem; line-height: 1.4; height: 2.8em; max-width: 34ch; margin-left: auto; opacity: .8; }
.pr-stage { position: relative; display: flex; gap: 1.5rem; overflow-x: auto; padding: 3rem 5vw; scroll-snap-type: x mandatory; scrollbar-width: none; }
.pr-ring { display: contents; }
.pr-hint { position: relative; padding: 0 5vw; font-size: .8rem; opacity: .5; }

/* poster (real or mock-up) */
.pr-poster { --bg: var(--color-teal); --stripe: var(--color-gold); --stripe2: var(--color-red); flex: 0 0 min(70vw, 320px); scroll-snap-align: center; aspect-ratio: 2/3; position: relative; overflow: hidden; background: var(--bg); color: #fff; box-shadow: 0 30px 60px -20px rgb(0 0 0 / .8); container-type: inline-size; }
.t-gold { --bg: var(--color-gold); --stripe: #f6c76a; --stripe2: var(--color-red); color: var(--color-ink); }
.t-navy { --bg: var(--color-navy); --stripe: var(--color-gold); --stripe2: var(--color-teal); }
.t-red { --bg: #b8262b; --stripe: var(--color-gold); --stripe2: var(--color-cream); }
.pr-real { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.mk-stripes { position: absolute; inset: 0 0 0 52%; width: 26%; background: linear-gradient(90deg, var(--stripe) 0 46%, transparent 46% 54%, var(--stripe2) 54%); opacity: .9; }
.mk-top { position: relative; display: flex; justify-content: space-between; align-items: start; padding: 5cqi; }
.mk-ed { display: grid; place-items: center; width: 17cqi; aspect-ratio: 1; background: var(--color-cream); color: var(--color-ink); font: 900 6cqi/1 var(--font-rock); border-radius: 3px; }
.mk-ed sup { font-size: .5em; } .mk-ed small { display: block; font-size: 2.6cqi; font-weight: 600; }
.mk-date { font: 900 6.5cqi var(--font-rock); font-stretch: 70%; text-transform: uppercase; }
.mk-logo { position: relative; text-align: center; margin-top: 2cqi; rotate: -6deg; }
.mk-script { display: block; font: 400 23cqi/0.9 var(--font-script); color: var(--color-cream); text-shadow: .03em .04em 0 var(--color-ink), .06em .08em 0 color-mix(in oklab, var(--color-ink) 40%, transparent); }
.t-gold .mk-script { color: #fff; }
.mk-sub { display: block; font: 400 9cqi var(--font-script); margin-top: -2cqi; padding-left: 20cqi; }
.mk-car { position: relative; width: 92%; margin: 1cqi auto 0; display: block; filter: drop-shadow(0 4cqi 3cqi rgb(0 0 0 / .45)); }
.mk-band { position: absolute; left: 0; right: 0; bottom: 0; background: var(--color-ink); color: var(--color-cream); padding: 3cqi 5cqi 4cqi; text-align: center; }
.mk-stars { font-size: 3.4cqi; letter-spacing: .6em; color: var(--color-cream); }
.mk-line { font: 900 5.2cqi var(--font-rock); font-stretch: 70%; text-transform: uppercase; margin-top: 1cqi; }
.mk-bands { font: 900 7.4cqi/1.05 var(--font-rock); font-stretch: 62%; text-transform: uppercase; color: var(--color-gold); margin-top: 1.5cqi; }
.mk-foot { font-size: 2.8cqi; text-transform: uppercase; letter-spacing: .12em; margin-top: 1.5cqi; opacity: .75; }

/* 3D mode */
.is-3d { height: 100dvh; padding-top: 5.5rem; }
.is-3d .pr-stage { display: block; overflow: visible; height: 72vh; perspective: 1400px; padding: 0; }
.is-3d .pr-ring { --w: min(44vh, 60vw); --r: calc(var(--w) * 2.9); translate: 0 0 calc(var(--r) * -1); display: block; position: relative; width: var(--w); aspect-ratio: 2/3; margin: 3vh auto 0; transform-style: preserve-3d; }
.is-3d .pr-poster { position: absolute; inset: 0; width: 100%; transform: rotateY(calc(var(--i) * var(--step))) translateZ(var(--r)); backface-visibility: hidden; filter: brightness(.4) saturate(.6); transition: filter .5s; }
.is-3d .pr-poster.on { filter: none; }
@media (max-width: 767px) {
  .pr-head { flex-direction: column; align-items: start; gap: .5rem; } .pr-now { text-align: left; } .pr-meta { margin-left: 0; }
  .is-3d .pr-ring { --w: 52vw; margin-top: 6vh; }
}
</style>
