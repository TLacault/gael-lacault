<script setup lang="ts">
import gsap from 'gsap'

// Two worlds behind one seam. The seam follows the pointer (desktop), drifts on its own when idle,
// and the side you're on widens. Phones get two stacked halves.
const root = ref<HTMLElement>()
const { t } = useLang()
const split = ref(50)

onMounted(() => {
  const el = root.value!
  const fine = matchMedia('(pointer: fine) and (min-width: 768px)').matches
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!fine) return
  let target = 50
  let lastMove = -1e4
  const onMove = (e: PointerEvent) => {
    const r = e.clientX / innerWidth
    // pointer on the left widens the festival, on the right widens the dojo
    target = 50 + (r - 0.5) * -36
    lastMove = performance.now()
  }
  const tick = () => {
    const now = performance.now()
    if (now - lastMove > 2500 && !still) target = 50 + Math.sin(now / 1400) * 9
    split.value += (target - split.value) * (still ? 1 : 0.08)
    el.style.setProperty('--split', `${split.value}%`)
  }
  addEventListener('pointermove', onMove, { passive: true })
  gsap.ticker.add(tick)
  onBeforeUnmount(() => { removeEventListener('pointermove', onMove); gsap.ticker.remove(tick) })
})
</script>

<template>
  <main ref="root" class="home">
    <!-- Festival -->
    <NuxtLink to="/festival" class="side side--rock group" :aria-label="t('Côté événementiel : Bouliac On The Rock', 'Events: Bouliac On The Rock')">
      <img class="rock-photo" src="/img/bg/f57.webp" alt="">
      <div class="rock-shade" aria-hidden="true" />
      <img class="rock-fl rock-fl--lp" src="/img/fx/les-paul.webp" alt="">
      <img class="rock-fl rock-fl--car" src="/img/fx/charger.webp" alt="">
      <div class="side-copy">
        <p class="kicker-rock">{{ t('Événementiel', 'Events') }}</p>
        <p class="title-rock"><span class="neon neon-on">Bouliac</span><b>On The Rock</b></p>
        <p class="sub-rock">{{ t('16 éditions · 7 000 entrées · voitures US & rock', '16 editions · 7,000 visitors · US cars & rock') }}</p>
        <span class="go-rock">{{ t('Entrer', 'Enter') }} →</span>
      </div>
    </NuxtLink>

    <!-- JKD -->
    <NuxtLink to="/jeet-kune-do" class="side side--jkd group" :aria-label="t('Côté arts martiaux : Jeet Kune Do', 'Martial arts: Jeet Kune Do')">
      <img class="jkd-photo" src="/img/jkd/2000-flying-kick-corse.webp" alt="">
      <div class="jkd-shade" aria-hidden="true" />
      <div class="side-copy side-copy--jkd">
        <p class="kicker-jkd">{{ t('Arts martiaux', 'Martial arts') }}</p>
        <p class="title-jkd">Jeet<br><em>Kune Do</em></p>
        <p class="sub-jkd">{{ t('Représentant de Jesse Glover, premier élève de Bruce Lee. Aujourd’hui à New York', 'Representative of Jesse Glover, Bruce Lee’s first student. Now in New York') }}</p>
        <span class="go-jkd">{{ t('Entrer', 'Enter') }} <i aria-hidden="true" /></span>
      </div>
    </NuxtLink>

    <h1 class="name"><span>Gaël</span> <span>Lacault</span></h1>
    <div class="home-top">
      <p class="home-name" aria-hidden="true"><span>Gaël</span> <span>Lacault</span></p>
      <LangSwitch class="home-lang" />
    </div>
  </main>
</template>

<style scoped>
.home { --split: 50%; position: relative; height: 100dvh; overflow: hidden; background: var(--color-night); }
.side { position: absolute; inset: 0; display: block; overflow: hidden; }
.side--rock { background: var(--color-ink); color: var(--color-cream); }
.rock-photo { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transform: scale(1.04); transition: transform 1.6s cubic-bezier(.2,.7,.1,1); }
.group:hover .rock-photo { transform: scale(1); }
.rock-shade { position: absolute; inset: 0; background: linear-gradient(to right, rgb(18 13 11 / .9), rgb(18 13 11 / .35) 70%), linear-gradient(to top, rgb(18 13 11 / .9), transparent 55%); }
.rock-fl { position: absolute; pointer-events: none; filter: drop-shadow(0 24px 24px rgb(0 0 0 / .6)); animation: bob 7s ease-in-out infinite; }
.rock-fl--lp { width: 9vw; top: 9vh; left: calc(var(--split) - 14vw); rotate: 20deg; }
.rock-fl--car { width: 24vw; top: 14vh; left: calc(var(--split) - 40vw); animation-delay: -3s; }
@keyframes bob { 50% { translate: 0 -12px; } }
.kicker-rock { font: 800 .75rem var(--font-rock); letter-spacing: .35em; text-transform: uppercase; color: var(--color-gold); }
.title-rock { display: grid; justify-items: start; margin-top: .6rem; }
.title-rock .neon { font-size: clamp(4rem, 9vw, 9rem); line-height: .9; rotate: -6deg; }
.title-rock b { font: 900 clamp(1.4rem, 3vw, 3rem)/1 var(--font-rock); font-stretch: 125%; letter-spacing: .06em; text-transform: uppercase; color: var(--color-gold); margin-top: -.1em; }
.sub-rock { margin-top: 1.2rem; font-weight: 600; max-width: 28ch; }
.go-rock { display: inline-block; margin-top: 1.4rem; padding: .75rem 1.4rem; border-radius: 999px; background: var(--color-red); font: 900 .95rem var(--font-rock); letter-spacing: .12em; text-transform: uppercase; transition: translate .2s; }
.group:hover .go-rock { translate: 0 -3px; }
.side--jkd { background: var(--color-night); color: var(--color-bone); clip-path: inset(0 0 0 var(--split)); }
.side-copy { position: absolute; bottom: 7vh; left: 5vw; max-width: 36vw; z-index: 2; }
.side-copy--jkd { left: auto; right: 5vw; text-align: right; }



.jkd-photo { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 30%; filter: grayscale(1) contrast(1.15) brightness(.75); transform: scale(1.04); transition: transform 1.6s cubic-bezier(.2,.7,.1,1); }
.group:hover .jkd-photo { transform: scale(1); }
.jkd-shade { position: absolute; inset: 0; background: linear-gradient(to left, rgb(13 13 12 / .85), rgb(13 13 12 / .1) 70%), linear-gradient(to top, rgb(13 13 12 / .8), transparent 50%); }
.kicker-jkd { font-size: .75rem; letter-spacing: .35em; text-transform: uppercase; color: var(--color-blood); }
.title-jkd { font: 400 clamp(3.2rem, 7.8vw, 8.6rem)/.86 var(--font-serif); margin-top: 1rem; letter-spacing: -.02em; }
.title-jkd em { font-style: italic; }
.sub-jkd { margin: 1.2rem 0 0 auto; max-width: 30ch; color: color-mix(in oklab, var(--color-bone) 75%, transparent); }
.go-jkd { display: inline-flex; align-items: center; gap: .8rem; margin-top: 1.6rem; font-size: .8rem; letter-spacing: .3em; text-transform: uppercase; }
.go-jkd i { width: 5rem; height: 1px; background: var(--color-blood); transform: scaleX(.6); transform-origin: right; transition: transform .5s cubic-bezier(.2,.7,.1,1); }
.group:hover .go-jkd i { transform: scaleX(1); }

.home-top { position: absolute; z-index: 6; top: 3vh; left: 3vw; right: 3vw; display: flex; justify-content: flex-end; align-items: center; pointer-events: none; }
.home-top > * { pointer-events: auto; }
.home-name { display: none; }
.home-lang { color: var(--color-bone); --ls-on: var(--color-bone); --ls-on-text: var(--color-night); }
.name { position: absolute; left: var(--split); top: 3.5vh; translate: -50% 0; z-index: 5; pointer-events: none; display: flex; gap: .4em; white-space: nowrap; font-size: clamp(.8rem, 1.1vw, 1rem); letter-spacing: .4em; text-transform: uppercase; }
.name span:first-child { color: var(--color-gold); font-family: var(--font-rock); font-weight: 900; }
.name span:last-child { color: var(--color-bone); font-family: var(--font-serif); font-style: italic; letter-spacing: .15em; text-transform: none; font-size: 1.3em; }

/* entrance */
.side-copy > * { animation: rise .9s cubic-bezier(.2,.8,.2,1) both; }
.side-copy > :nth-child(2) { animation-delay: .1s } .side-copy > :nth-child(3) { animation-delay: .2s } .side-copy > :nth-child(4) { animation-delay: .3s }
@keyframes rise { from { opacity: 0; translate: 0 30px; } }

@media (max-width: 767px) {
  .side--rock { bottom: 50%; } .side--jkd { top: 50%; clip-path: none; }
  /* phones: two calm halves, the name and the language switch in one top bar */
  .home-top { top: 0; left: 0; right: 0; padding: 1rem 5vw; justify-content: space-between; background: linear-gradient(rgb(18 13 11 / .85), transparent); }
  .home-name { display: flex; gap: .35em; align-items: baseline; font-size: .85rem; letter-spacing: .3em; text-transform: uppercase; }
  .home-name span:first-child { color: var(--color-gold); font-family: var(--font-rock); font-weight: 900; }
  .home-name span:last-child { color: var(--color-bone); font-family: var(--font-serif); font-style: italic; letter-spacing: .05em; text-transform: none; font-size: 1.25em; }
  .name { display: none; }
  .rock-fl { display: none; }
  .side-copy, .side-copy--jkd { left: 6vw; right: 6vw; max-width: none; bottom: 4vh; }
  .side-copy--jkd { left: auto; }
  .kicker-rock, .kicker-jkd { font-size: .65rem; letter-spacing: .3em; }
  .title-rock .neon { font-size: 17vw; } .title-rock b { font-size: 6.4vw; }
  .title-jkd { font-size: 14vw; margin-top: .4rem; }
  .sub-rock, .sub-jkd { font-size: .85rem; margin-top: .7rem; max-width: 30ch; }
  .sub-jkd { margin-left: auto; }
  .go-rock { margin-top: .9rem; padding: .55rem 1.1rem; font-size: .8rem; }
  .go-jkd { margin-top: .9rem; }
}
</style>
