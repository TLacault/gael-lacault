<script setup lang="ts">
import gsap from 'gsap'

// A picture that follows the cursor while a list row is hovered. It leans into the direction of
// travel and swaps pictures with a short crossfade. Fine pointers only: touch layouts show the
// picture inline in the row instead.
const props = defineProps<{ src: string | null; alt?: string; tone?: 'rock' | 'mono' }>()
const box = ref<HTMLElement>()
const shown = ref<string | null>(null)
watch(() => props.src, (s) => { if (s) shown.value = s })

onMounted(() => {
  if (!matchMedia('(pointer: fine)').matches) return
  const el = box.value!
  const x = gsap.quickTo(el, 'x', { duration: 0.55, ease: 'power3' })
  const y = gsap.quickTo(el, 'y', { duration: 0.55, ease: 'power3' })
  const r = gsap.quickTo(el, 'rotate', { duration: 0.6, ease: 'power3' })
  let lx = 0
  const move = (e: PointerEvent) => { x(e.clientX); y(e.clientY); r(gsap.utils.clamp(-12, 12, (e.clientX - lx) * 0.6)); lx = e.clientX }
  addEventListener('pointermove', move, { passive: true })
  onBeforeUnmount(() => removeEventListener('pointermove', move))
})
</script>

<template>
  <div ref="box" class="hp" :class="[{ on: !!src }, `hp--${tone ?? 'rock'}`]" aria-hidden="true">
    <div class="hp-frame">
      <Transition name="hp"><img v-if="shown" :key="shown" :src="shown" :alt="alt ?? ''"></Transition>
    </div>
  </div>
</template>

<style scoped>
.hp { position: fixed; left: 0; top: 0; z-index: 40; pointer-events: none; width: clamp(220px, 22vw, 340px); }
.hp-frame { position: relative; translate: -50% -50%; aspect-ratio: 4/3; overflow: hidden; opacity: 0; scale: .6; transition: opacity .25s, scale .45s cubic-bezier(.3,1.4,.5,1); box-shadow: 0 30px 60px -20px rgb(0 0 0 / .7); }
.on .hp-frame { opacity: 1; scale: 1; }
.hp--rock .hp-frame { border: 4px solid var(--color-cream); border-radius: 4px; }
.hp--mono .hp-frame { aspect-ratio: 10/9; }
.hp--mono img { filter: grayscale(1) contrast(1.1); }
.hp img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 25%; }
.hp-enter-active, .hp-leave-active { transition: opacity .25s; }
.hp-enter-from, .hp-leave-to { opacity: 0; }
@media (pointer: coarse) { .hp { display: none; } }
</style>
