<!--
kind: section
energy: lively
cost: gsap (ScrollTrigger pin)
interaction: scroll
mood: any
Pins the section and turns vertical scroll into horizontal travel on desktop.
On small screens / reduced motion it is a native swipeable row with scroll-snap.
Exposes the tween through the `ready` event for nested containerAnimation triggers.
-->
<script setup lang="ts">
import gsap from 'gsap'

const emit = defineEmits<{ ready: [tween: gsap.core.Tween] }>()
const section = ref<HTMLElement>()
const track = ref<HTMLElement>()

useGsap(section, (mm) => {
  mm.add(`(min-width: 768px) and ${MOTION_OK}`, () => {
    const distance = () => track.value!.scrollWidth - innerWidth
    const tween = gsap.to(track.value!, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: {
        trigger: section.value,
        start: 'top top',
        end: () => `+=${distance()}`,
        pin: true,
        scrub: 0.6,
        invalidateOnRefresh: true,
      },
    })
    emit('ready', tween)
  })
})
</script>

<template>
  <section ref="section" class="overflow-hidden">
    <slot name="head" />
    <div class="fx-hscroll overflow-x-auto md:overflow-visible md:motion-reduce:overflow-x-auto">
      <div ref="track" class="flex w-max gap-4 px-4 md:gap-6 md:px-10">
        <slot />
      </div>
    </div>
  </section>
</template>

<style scoped>
.fx-hscroll { scroll-snap-type: x mandatory; scroll-padding-inline: 1rem; scrollbar-width: none; }
@media (min-width: 768px) { .fx-hscroll { scroll-snap-type: none; } }
</style>
