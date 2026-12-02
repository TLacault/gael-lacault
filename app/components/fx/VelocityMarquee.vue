<!--
kind: banner
energy: lively
cost: gsap (+ Lenis velocity)
interaction: scroll
mood: sport, streetwear, event
Infinite marquee that speeds up, skews and flips direction with scroll velocity.
-->
<script setup lang="ts">
import gsap from 'gsap'

const props = withDefaults(defineProps<{ speed?: number }>(), { speed: 60 })
const track = ref<HTMLElement>()
const first = ref<HTMLElement>()
let stop = () => {}

onMounted(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const lenis = useNuxtApp().$lenis
  const skew = gsap.quickTo(track.value!, 'skewX', { duration: 0.5, ease: 'power3' })
  let x = 0
  let dir = 1
  let boost = 0
  const tick = (_t: number, dt: number) => {
    const v = lenis?.velocity ?? 0
    if (Math.abs(v) > 0.5) dir = Math.sign(v)
    boost += (Math.abs(v) * 25 - boost) * 0.1
    const w = first.value!.offsetWidth
    x = gsap.utils.wrap(-w, 0, x - (props.speed + boost) * dir * (dt / 1000))
    gsap.set(track.value!, { x })
    skew(gsap.utils.clamp(-12, 12, -v * 0.6))
  }
  gsap.ticker.add(tick)
  stop = () => gsap.ticker.remove(tick)
})
onBeforeUnmount(() => stop())
</script>

<template>
  <div class="overflow-hidden">
    <div ref="track" class="flex w-max will-change-transform">
      <div ref="first" class="flex shrink-0"><slot /></div>
      <div class="flex shrink-0" aria-hidden="true"><slot /></div>
    </div>
  </div>
</template>
