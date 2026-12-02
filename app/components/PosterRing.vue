<script setup lang="ts">
import gsap from 'gsap'
import { posters } from '~/data/content'

// Signature of the festival side: the posters hang on a 3D carousel; scroll turns it, the pointer tilts it.
// Reduced motion / no JS: a plain swipeable row.
const section = ref<HTMLElement>()
const ring = ref<HTMLElement>()
const active = ref(posters.length - 1)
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
    // newest poster first: start the ring on it
    gsap.set(ring.value!, { rotateY: 0 })
    const onMove = (e: PointerEvent) => tilt((e.clientY / innerHeight - 0.5) * -10)
    addEventListener('pointermove', onMove, { passive: true })
    return () => { removeEventListener('pointermove', onMove); tween.kill() }
  })
})
</script>

<template>
  <section ref="section" class="pr section" aria-labelledby="pr-title">
    <div class="pr-head">
      <h2 id="pr-title" class="pr-title">Les affiches</h2>
      <p class="pr-year" aria-live="polite">{{ posters[active]?.year }}</p>
    </div>
    <div class="pr-stage">
      <div ref="ring" class="pr-ring">
        <article
          v-for="(p, i) in posters" :key="p.year" class="pr-poster"
          :class="{ on: i === active }"
          :style="{ '--i': i, '--step': `${step}deg`, background: p.bg }"
        >
          <span class="pr-ed">{{ p.edition }}<sup>{{ p.edition === 1 ? 're' : 'e' }}</sup></span>
          <img v-if="p.poster" class="pr-real" :src="p.poster" :alt="`Affiche Bouliac On The Rock ${p.year}`" loading="lazy">
          <template v-else>
          <div class="pr-img"><img :src="p.img" :alt="`Bouliac On The Rock ${p.year}`" loading="lazy"></div>
          <p class="pr-name">Bouliac<br>on the rock</p>
          <p class="pr-head-line">{{ p.head }}</p>
          <p class="pr-foot"><span>{{ p.year }}</span><span>Parking du stade · Bouliac (33)</span></p>
          </template>
        </article>
      </div>
    </div>
    <p class="pr-hint">Affiches reconstituées en attendant les originaux en HD.</p>
  </section>
</template>

<style scoped>
.pr { position: relative; background: var(--color-ink); color: var(--color-cream); padding: 6rem 0 3rem; }
.pr-head { position: relative; z-index: 2; pointer-events: none; display: flex; justify-content: space-between; align-items: end; padding: 0 5vw; }
.pr-title { font: 900 clamp(2.5rem, 7vw, 6.5rem)/.85 var(--font-rock); font-stretch: 125%; text-transform: uppercase; }
.pr-year { font: 900 clamp(3rem, 9vw, 8rem)/.8 var(--font-rock); font-stretch: 62%; color: var(--color-sun); font-variant-numeric: tabular-nums; }
.pr-stage { display: flex; gap: 1.5rem; overflow-x: auto; padding: 3rem 5vw; scroll-snap-type: x mandatory; scrollbar-width: none; }
.pr-ring { display: contents; }
.pr-poster { flex: 0 0 min(70vw, 320px); scroll-snap-align: center; aspect-ratio: 2/3; border: 4px solid var(--color-cream); color: var(--color-ink); padding: 1rem; display: grid; grid-template-rows: auto 1fr auto auto auto; gap: .6rem; position: relative; box-shadow: 10px 10px 0 var(--color-pink); }
.pr-ed { position: absolute; top: -1.4rem; right: -1.2rem; width: 4.2rem; aspect-ratio: 1; border-radius: 50%; display: grid; place-content: center; background: var(--color-cream); border: 3px solid var(--color-ink); font: 900 1.4rem var(--font-rock); rotate: 12deg; z-index: 1; }
.pr-ed sup { font-size: .5em; }
.pr-real { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.pr-img { border: 3px solid var(--color-ink); overflow: hidden; background: #000; min-height: 0; }
.pr-img img { width: 100%; height: 100%; object-fit: cover; filter: contrast(1.15) saturate(1.25); }
.pr-name { font: 900 2.1rem/.82 var(--font-rock); font-stretch: 125%; text-transform: uppercase; }
.pr-head-line { font: 800 1rem var(--font-rock); background: var(--color-ink); color: var(--color-cream); padding: .3rem .5rem; justify-self: start; text-transform: uppercase; }
.pr-foot { display: flex; justify-content: space-between; gap: .6rem; font-size: .7rem; font-weight: 700; text-transform: uppercase; border-top: 3px solid var(--color-ink); padding-top: .4rem; }
.pr-hint { padding: 0 5vw; font-size: .8rem; opacity: .5; }

/* 3D mode */
.is-3d { height: 100dvh; padding-top: 5rem; }
.is-3d .pr-stage { display: block; overflow: visible; height: 74vh; margin-top: 0; perspective: 1400px; padding: 0; }
.is-3d .pr-ring { --r: calc(min(46vh, 60vw) * 3.4); translate: 0 0 calc(var(--r) * -1); display: block; position: relative; width: min(46vh, 60vw); aspect-ratio: 2/3; margin: 2vh auto 0; transform-style: preserve-3d; }
.is-3d .pr-poster { position: absolute; inset: 0; width: 100%; transform: rotateY(calc(var(--i) * var(--step))) translateZ(var(--r)); backface-visibility: hidden; filter: brightness(.45) saturate(.7); transition: filter .5s; }
.is-3d .pr-poster.on { filter: none; }
@media (max-width: 767px) { .is-3d .pr-ring { width: 46vw; margin-top: 10vh; --r: calc(46vw * 3.2); } .pr-name { font-size: 1.6rem; } }
</style>
