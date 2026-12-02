<script setup lang="ts">
import gsap from 'gsap'

// Two worlds behind one seam. The seam follows the pointer (desktop), drifts on its own when idle,
// and the side you're on widens. Phones get two stacked halves.
const root = ref<HTMLElement>()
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
    <NuxtLink to="/festival" class="side side--rock group" aria-label="Côté événementiel : Bouliac On The Rock">
      <div class="rock-bg dots" aria-hidden="true" />
      <span class="shape shape--circle" aria-hidden="true" />
      <span class="shape shape--tri" aria-hidden="true" />
      <span class="shape shape--zig" aria-hidden="true" />
      <div class="rock-photo brut" aria-hidden="true"><img src="/img/botr/ok3Fu78WsU4.webp" alt=""></div>
      <div class="side-copy">
        <p class="kicker-rock">Événementiel</p>
        <p class="title-rock">Bouliac<br>On The<br><span>Rock</span></p>
        <p class="sub-rock">18 éditions · des milliers d’entrées · voitures US & rock</p>
        <span class="go-rock brut">Entrer →</span>
      </div>
    </NuxtLink>

    <!-- JKD -->
    <NuxtLink to="/jeet-kune-do" class="side side--jkd group" aria-label="Côté arts martiaux : Jeet Kune Do">
      <img class="jkd-photo" src="/img/jkd/2000-flying-kick-corse.webp" alt="">
      <div class="jkd-shade" aria-hidden="true" />
      <div class="side-copy side-copy--jkd">
        <p class="kicker-jkd">Arts martiaux</p>
        <p class="title-jkd">Jeet<br><em>Kune Do</em></p>
        <p class="sub-jkd">Représentant de Jesse Glover, premier élève de Bruce Lee, pour la France</p>
        <span class="go-jkd">Entrer <i aria-hidden="true" /></span>
      </div>
    </NuxtLink>

    <h1 class="name"><span>Gaël</span> <span>Lacault</span></h1>
  </main>
</template>

<style scoped>
.home { --split: 50%; position: relative; height: 100dvh; overflow: hidden; background: var(--color-night); }
.side { position: absolute; inset: 0; display: block; overflow: hidden; }
.side--rock { background: var(--color-cream); color: var(--color-ink); }
.side--jkd { background: var(--color-night); color: var(--color-bone); clip-path: inset(0 0 0 var(--split)); }
.side-copy { position: absolute; bottom: 7vh; left: 5vw; max-width: 36vw; z-index: 2; }
.side-copy--jkd { left: auto; right: 5vw; text-align: right; }

.rock-bg { position: absolute; inset: 0; opacity: .12; }
.rock-photo { position: absolute; top: 9vh; left: calc(var(--split) - 22vw); width: 15vw; aspect-ratio: 4/5; overflow: hidden; rotate: -5deg; background: var(--color-sun); }
.rock-photo img { width: 100%; height: 100%; object-fit: cover; mix-blend-mode: multiply; filter: contrast(1.1) saturate(1.3); }
.shape { position: absolute; z-index: 1; animation: bob 6s ease-in-out infinite; }
.shape--circle { width: 9vw; aspect-ratio: 1; border-radius: 50%; background: var(--color-pink); border: 3px solid var(--color-ink); top: 8vh; left: 4vw; }
.shape--tri { width: 0; height: 0; border-left: 4vw solid transparent; border-right: 4vw solid transparent; border-bottom: 7vw solid var(--color-sky); top: 52vh; left: calc(var(--split) - 14vw); animation-delay: -2s; filter: drop-shadow(4px 4px 0 var(--color-ink)); }
.shape--zig { width: 14vw; height: 2.2vw; top: 36vh; left: 3vw; background: linear-gradient(135deg, var(--color-grape) 25%, transparent 25%) -1.1vw 0/2.2vw 2.2vw, linear-gradient(225deg, var(--color-grape) 25%, transparent 25%) -1.1vw 0/2.2vw 2.2vw; animation-delay: -4s; }
@keyframes bob { 50% { translate: 0 -14px; rotate: 6deg; } }

.kicker-rock { font: 800 .85rem/1 var(--font-rock); letter-spacing: .2em; text-transform: uppercase; background: var(--color-ink); color: var(--color-sun); display: inline-block; padding: .4rem .6rem; }
.title-rock { font: 900 clamp(3rem, 6.4vw, 7rem)/.82 var(--font-rock); font-stretch: 125%; text-transform: uppercase; margin-top: 1rem; letter-spacing: -.02em; }
.title-rock span { color: var(--color-pink); -webkit-text-stroke: 3px var(--color-ink); paint-order: stroke fill; text-shadow: 5px 5px 0 var(--color-ink); }
.sub-rock { margin-top: 1.2rem; font-weight: 600; max-width: 26ch; }
.go-rock { display: inline-block; margin-top: 1.4rem; padding: .8rem 1.4rem; background: var(--color-sun); font: 900 1rem var(--font-rock); text-transform: uppercase; }
.group:hover .go-rock { transform: translate(-3px, -3px); box-shadow: 9px 9px 0 var(--color-ink); }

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

.name { position: absolute; left: var(--split); top: 3.5vh; translate: -50% 0; z-index: 5; pointer-events: none; display: flex; gap: .4em; white-space: nowrap; font-size: clamp(.8rem, 1.1vw, 1rem); letter-spacing: .4em; text-transform: uppercase; }
.name span:first-child { color: var(--color-ink); font-family: var(--font-rock); font-weight: 900; }
.name span:last-child { color: var(--color-bone); font-family: var(--font-serif); font-style: italic; letter-spacing: .15em; text-transform: none; font-size: 1.3em; }

/* entrance */
.side-copy > * { animation: rise .9s cubic-bezier(.2,.8,.2,1) both; }
.side-copy > :nth-child(2) { animation-delay: .1s } .side-copy > :nth-child(3) { animation-delay: .2s } .side-copy > :nth-child(4) { animation-delay: .3s }
@keyframes rise { from { opacity: 0; translate: 0 30px; } }

@media (max-width: 767px) {
  .side--rock { bottom: 50%; } .side--jkd { top: 50%; clip-path: none; }
  .side-copy, .side-copy--jkd { max-width: 88vw; bottom: 4vh; }
  .rock-photo { top: 4vh; left: auto; right: 5vw; width: 22vw; }
  .side-copy:not(.side-copy--jkd) { bottom: 3vh; }
  .shape--tri { display: none; }
  .title-rock { font-size: 13vw; } .title-jkd { font-size: 15vw; }
  .sub-rock, .sub-jkd { font-size: .85rem; } .go-rock { margin-top: .8rem; padding: .5rem 1rem; }
  .name { left: 50%; top: 50%; translate: -50% -50%; background: var(--color-night); padding: .5rem 1rem; }
  .name span:first-child { color: var(--color-sun); }
}
</style>
