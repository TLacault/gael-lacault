<script setup lang="ts">
import gsap from 'gsap'
import { editions } from '~/data/content'
import type { T } from '~/composables/useLang'

type Metric = 'visitors' | 'cars' | 'bands'
const { t, tr, num } = useLang()
const metrics: { key: Metric; label: T; unit: T; color: string }[] = [
  { key: 'visitors', label: { fr: 'Entrées', en: 'Visitors' }, unit: { fr: 'entrées', en: 'visitors' }, color: 'var(--color-red)' },
  { key: 'cars', label: { fr: 'Voitures', en: 'Cars' }, unit: { fr: 'voitures', en: 'cars' }, color: 'var(--color-teal)' },
  { key: 'bands', label: { fr: 'Groupes', en: 'Bands' }, unit: { fr: 'groupes', en: 'bands' }, color: 'var(--color-gold)' },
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
      <div role="tablist" :aria-label="t('Indicateur', 'Metric')" class="gc-tabs">
        <button
          v-for="m in metrics" :key="m.key" role="tab" :aria-selected="metric === m.key"
          class="gc-tab" :style="{ '--c': m.color }" @click="metric = m.key"
        >{{ tr(m.label) }}</button>
      </div>
      <p class="gc-read" aria-live="polite">
        <span class="gc-read-year">{{ shown.year }}</span>
        <span v-if="'covid' in shown">{{ t('Covid · pas d’édition', 'Covid · no festival') }}</span>
        <span v-else><b>{{ num(shown[metric]) }}</b> {{ tr(current.unit) }}</span>
      </p>
    </div>
    <div class="gc-plot" :style="{ gridTemplateColumns: `repeat(${editions.length}, 1fr)` }" @pointerleave="hover = null">
      <div
        v-for="(e, i) in editions" :key="e.year" class="gc-col"
        @pointerenter="hover = i" @focus="hover = i" @blur="hover = null"
        tabindex="0" :aria-label="'covid' in e ? `${e.year} : ${t('pas d’édition (covid)', 'no festival (covid)')}` : `${e.year} : ${num(e[metric])} ${tr(current.unit)}`"
      >
        <div v-if="'covid' in e" class="gc-covid"><span class="gc-hatch stripes" /><span class="gc-covid-t">Covid</span></div>
        <div v-else class="gc-bar" :class="{ on: hover === i }" :style="{ height: `${(e[metric] / max) * 100}%`, background: current.color, '--c': current.color }" />
        <span class="gc-year">{{ String(e.year).slice(2) }}</span>
      </div>
    </div>
    <p class="gc-note">{{ t('Chiffres provisoires, à remplacer par les vrais bilans.', 'Provisional figures, to be replaced with the real numbers.') }}</p>
  </div>
</template>

<style scoped>
.gc { background: color-mix(in oklab, var(--color-ink) 70%, transparent); backdrop-filter: blur(6px); border: 1px solid color-mix(in oklab, var(--color-cream) 18%, transparent); border-radius: 6px; padding: clamp(1rem, 3vw, 2rem); color: var(--color-cream); }
.gc-top { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 1rem; align-items: center; }
.gc-tabs { display: flex; gap: .5rem; flex-wrap: wrap; }
.gc-tab { cursor: pointer; padding: .5rem 1.1rem; border: 1px solid color-mix(in oklab, var(--color-cream) 30%, transparent); border-radius: 999px; font: 800 .8rem var(--font-rock); letter-spacing: .1em; text-transform: uppercase; color: var(--color-cream); transition: background .2s, border-color .2s, color .2s; }
.gc-tab[aria-selected="true"] { background: var(--c); border-color: var(--c); color: var(--color-ink); }
.gc-read { display: flex; align-items: baseline; gap: .8rem; }
.gc-read-year { font: 900 2.6rem/1 var(--font-rock); font-stretch: 62%; color: var(--color-gold); font-variant-numeric: tabular-nums; }
.gc-read b { font: 900 1.6rem var(--font-rock); font-variant-numeric: tabular-nums; }
.gc-plot { display: grid; gap: clamp(3px, .7vw, 10px); height: clamp(220px, 40vh, 380px); align-items: end; margin-top: 1.5rem; border-bottom: 1px solid color-mix(in oklab, var(--color-cream) 40%, transparent); }
.gc-col { position: relative; height: 100%; display: flex; align-items: flex-end; outline: none; }
.gc-bar { width: 100%; border-radius: 3px 3px 0 0; transform-origin: bottom; transition: height .6s cubic-bezier(.2,.8,.2,1), background .3s, filter .15s; box-shadow: 0 0 18px -4px var(--c, transparent); }
.gc-bar.on, .gc-col:focus-visible .gc-bar { filter: brightness(1.25); }
.gc-covid { position: relative; width: 100%; height: 100%; display: grid; place-items: center; }
.gc-hatch { position: absolute; inset: 0; color: color-mix(in oklab, var(--color-cream) 18%, transparent); }
.gc-covid-t { position: relative; writing-mode: vertical-rl; rotate: 180deg; font: 800 .7rem var(--font-rock); letter-spacing: .2em; text-transform: uppercase; background: var(--color-ink); padding: .4rem .1rem; }
.gc-year { position: absolute; bottom: -1.6rem; left: 50%; translate: -50% 0; font: 600 .7rem var(--font-mono); opacity: .7; }
.gc-note { margin-top: 2.4rem; font-size: .75rem; opacity: .5; }
</style>
