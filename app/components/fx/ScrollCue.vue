<!--
kind: hero
energy: calm
cost: css (+ scroll listener)
interaction: scroll
mood: any
"Scroll" invitation: a hairline with an accent segment that keeps travelling down it.
Bows out after the first 80px of scroll and comes back at the top. Colours: currentColor + --accent.
-->
<script setup lang="ts">
withDefaults(defineProps<{ label?: string }>(), { label: 'Scroll' })
const gone = ref(false)
const onScroll = () => (gone.value = scrollY > 80)
onMounted(() => addEventListener('scroll', onScroll, { passive: true }))
onBeforeUnmount(() => removeEventListener('scroll', onScroll))
</script>

<template>
  <div class="fx-cue flex items-center gap-3" :class="gone && 'is-gone'" aria-hidden="true">
    <span class="fx-cue-rail relative block h-14 w-px overflow-hidden" />
    <span class="text-[13px]">{{ label }}</span>
  </div>
</template>

<style scoped>
.fx-cue { transition: opacity 0.6s, translate 0.8s cubic-bezier(0.22, 1, 0.36, 1); }
.fx-cue.is-gone { opacity: 0; translate: 0 12px; }
.fx-cue-rail { background: color-mix(in oklab, currentColor 22%, transparent); }
.fx-cue-rail::after {
  content: "";
  position: absolute;
  inset-inline: 0;
  top: 0;
  height: 40%;
  background: var(--accent);
  animation: fx-cue 1.8s cubic-bezier(0.65, 0, 0.35, 1) infinite;
}
@keyframes fx-cue {
  from { translate: 0 -100%; }
  to { translate: 0 250%; }
}
</style>
