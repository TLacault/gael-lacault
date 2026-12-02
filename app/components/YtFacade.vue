<script setup lang="ts">
// Poster + play button; the real iframe only loads on click (no YouTube cookies or weight before that).
defineProps<{ id: string; title: string; thumb?: string }>()
const { t } = useLang()
const on = ref(false)
</script>

<template>
  <div class="relative aspect-video overflow-hidden bg-black">
    <iframe v-if="on" class="absolute inset-0 size-full" :src="`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`" :title="title" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen />
    <button v-else class="group absolute inset-0 size-full" :aria-label="`${t('Lire la vidéo', 'Play video')} : ${title}`" @click="on = true">
      <img :src="thumb ?? `/img/botr/${id}.webp`" :alt="title" loading="lazy" class="size-full object-cover transition duration-500 group-hover:scale-105">
      <slot />
    </button>
  </div>
</template>
