<script setup lang="ts">
const { lang, setLang } = useLang()
</script>

<template>
  <div class="ls" role="group" :aria-label="lang === 'en' ? 'Language' : 'Langue'">
    <span class="ls-pill" :class="{ en: lang === 'en' }" aria-hidden="true" />
    <button v-for="l in (['fr', 'en'] as const)" :key="l" type="button" :aria-pressed="lang === l" :lang="l" @click="setLang(l)">{{ l.toUpperCase() }}</button>
  </div>
</template>

<style scoped>
/* Colours come from the parent: currentColor for the frame, --ls-on / --ls-on-text for the active pill. */
.ls { position: relative; display: inline-grid; grid-template-columns: 1fr 1fr; border: 1px solid color-mix(in oklab, currentColor 45%, transparent); border-radius: 999px; padding: 2px; font: 700 .7rem/1 var(--font-sans); letter-spacing: .12em; view-transition-name: lang-switch; }
.ls button { position: relative; z-index: 1; cursor: pointer; padding: .45rem .65rem; color: inherit; transition: color .3s; }
.ls button[aria-pressed="true"] { color: var(--ls-on-text, #000); }
.ls button:focus-visible { outline: 2px solid var(--ls-on, currentColor); outline-offset: 2px; border-radius: 999px; }
.ls-pill { position: absolute; top: 2px; bottom: 2px; left: 2px; width: calc(50% - 2px); border-radius: 999px; background: var(--ls-on, currentColor); transition: translate .35s cubic-bezier(.3,.7,.2,1); }
.ls-pill.en { translate: 100% 0; }
</style>
