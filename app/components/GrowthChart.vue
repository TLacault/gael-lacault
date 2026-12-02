<script setup lang="ts">
import gsap from 'gsap'
import { editions } from '~/data/content'

type Metric = 'visitors' | 'cars' | 'bands'
const metrics: { key: Metric; label: string; unit: string; color: string }[] = [
  { key: 'visitors', label: 'Entrées', unit: 'entrées', color: 'var(--color-pink)' },
  { key: 'cars', label: 'Voitures', unit: 'voitures', color: 'var(--color-sky)' },
  { key: 'bands', label: 'Groupes', unit: 'groupes', color: 'var(--color-sun)' },
]
const metric = ref<Metric>('visitors')
const current = computed(() => metrics.find(m => m.key === metric.value)!)
const max = computed(() => Math.max(...editions.map(e => e[metric.value])))
const hover = ref<number | null>(null)
const shown = computed(() => editions[hover.value ?? editions.length - 1]!)

const root = ref<HTMLElement>()
useGsap(root, (mm) => {
  mm.add(MOTION_OK, () => {
    gsap.fromTo('.gc-bar', { scaleY: 0 }, {
      scaleY: 1, ease: 'power2.out', stagger: 0.04,
      scrollTrigger: { trigger: '.gc-plot', ...REVEAL },
    })
  })
})
</script>

<template>
  <div ref="root" class="gc">
    <div class="gc-top">
      <div role="tablist" aria-label="Indicateur" class="gc-tabs">
        <button
          v-for="m in metrics" :key="m.key" role="tab" :aria-selected="metric === m.key"
          class="gc-tab" :style="{ '--c': m.color }" @click="metric = m.key"
        >{{ m.label }}</button>
      </div>
      <p class="gc-read" aria-live="polite">
        <span class="gc-read-year">{{ shown.year }}</span>
        <span v-if="'covid' in shown">Covid · pas d’édition</span>
        <span v-else><b>{{ shown[metric].toLocaleString('fr-FR') }}</b> {{ current.unit }}</span>
      </p>
    </div>
    <div class="gc-plot" @pointerleave="hover = null">
      <div
        v-for="(e, i) in editions" :key="e.year" class="gc-col"
        @pointerenter="hover = i" @focus="hover = i" @blur="hover = null"
        tabindex="0" :aria-label="'covid' in e ? `${e.year} : pas d'édition (covid)` : `${e.year} : ${e[metric]} ${current.unit}`"
      >
        <div v-if="'covid' in e" class="gc-covid stripes"><span>COVID</span></div>
        <div v-else class="gc-bar" :class="{ on: hover === i }" :style="{ height: `${(e[metric] / max) * 100}%`, background: current.color }" />
        <span class="gc-year">{{ String(e.year).slice(2) }}</span>
      </div>
    </div>
    <p class="gc-note">Chiffres provisoires, à remplacer par les vrais bilans.</p>
  </div>
</template>

<style scoped>
.gc { background: #fff; border: 3px solid var(--color-ink); box-shadow: 10px 10px 0 var(--color-ink); padding: clamp(1rem, 3vw, 2rem); }
.gc-top { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 1rem; align-items: center; }
.gc-tabs { display: flex; gap: .5rem; flex-wrap: wrap; }
.gc-tab { cursor: pointer; padding: .5rem 1rem; border: 3px solid var(--color-ink); border-radius: 999px; font: 800 .9rem var(--font-rock); text-transform: uppercase; background: #fff; transition: background .15s, transform .15s; }
.gc-tab[aria-selected="true"] { background: var(--c); transform: rotate(-2deg); }
.gc-read { display: flex; align-items: baseline; gap: .8rem; font-weight: 600; }
.gc-read-year { font: 900 2.4rem/1 var(--font-rock); font-stretch: 62%; font-variant-numeric: tabular-nums; }
.gc-read b { font: 900 1.6rem var(--font-rock); font-variant-numeric: tabular-nums; }
.gc-plot { display: grid; grid-template-columns: repeat(20, 1fr); gap: clamp(2px, .6vw, 8px); height: clamp(220px, 40vh, 380px); align-items: end; margin-top: 1.5rem; border-bottom: 3px solid var(--color-ink); }
.gc-col { position: relative; height: 100%; display: flex; align-items: flex-end; outline: none; }
.gc-bar { width: 100%; border: 2px solid var(--color-ink); border-bottom: 0; transform-origin: bottom; transition: height .6s cubic-bezier(.2,.8,.2,1), background .3s, filter .15s; }
.gc-bar.on, .gc-col:focus-visible .gc-bar { filter: brightness(.85); outline: 3px solid var(--color-ink); }
.gc-covid { width: 100%; height: 100%; opacity: .25; display: grid; place-items: center; }
.gc-covid span { writing-mode: vertical-rl; rotate: 180deg; font: 900 .7rem var(--font-rock); background: #fff; padding: .3rem 0; opacity: 1; }
.gc-year { position: absolute; bottom: -1.6rem; left: 50%; translate: -50% 0; font: 700 .7rem var(--font-mono); }
.gc-note { margin-top: 2.4rem; font-size: .75rem; opacity: .55; }
</style>
