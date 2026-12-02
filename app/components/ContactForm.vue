<script setup lang="ts">
import { CONTACT_EMAIL } from '~/data/content'

// Same form on both sides, two skins. ponytail: opens a pre-filled mail; swap for a server route
// (Resend / Brevo) once there's a host.
const props = defineProps<{ variant: 'rock' | 'mono'; subject: string }>()
const { t, tr } = useLang()
const name = ref('')
const email = ref('')
const topic = ref(0)
const message = ref('')
const sent = ref(false)
const topics = props.variant === 'rock'
  ? [{ fr: 'Organisation d’événement', en: 'Event planning' }, { fr: 'Réseau & partenaires', en: 'Network & partners' }, { fr: 'Groupes & booking', en: 'Bands & booking' }, { fr: 'Autre', en: 'Other' }]
  : [{ fr: 'Cours d’essai', en: 'Trial class' }, { fr: 'Self-défense', en: 'Self-defense' }, { fr: 'Stage / séminaire', en: 'Seminar' }, { fr: 'Autre', en: 'Other' }]

function submit() {
  const body = `${message.value}\n\n— ${name.value} (${email.value})`
  location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`[${props.subject}] ${tr(topics[topic.value]!)}`)}&body=${encodeURIComponent(body)}`
  sent.value = true
}
</script>

<template>
  <form :class="['cf', `cf--${variant}`]" @submit.prevent="submit">
    <div class="cf-row">
      <label class="cf-field"><span>{{ t('Nom', 'Name') }}</span><input v-model="name" required autocomplete="name"></label>
      <label class="cf-field"><span>Email</span><input v-model="email" type="email" required autocomplete="email"></label>
    </div>
    <fieldset class="cf-topics">
      <legend class="sr-only">{{ t('Sujet', 'Topic') }}</legend>
      <label v-for="(tp, i) in topics" :key="i" class="cf-chip" :class="{ on: topic === i }">
        <input v-model="topic" type="radio" name="topic" :value="i" class="sr-only">{{ tr(tp) }}
      </label>
    </fieldset>
    <label class="cf-field"><span>Message</span><textarea v-model="message" rows="5" required /></label>
    <div class="cf-end">
      <button type="submit" class="cf-send">{{ t('Envoyer', 'Send') }}</button>
      <p v-if="sent" class="cf-note" role="status">{{ t('Votre messagerie s’ouvre avec le message prêt à partir.', 'Your mail app opens with the message ready to send.') }}</p>
    </div>
  </form>
</template>

<style scoped>
.cf { display: grid; gap: 1.5rem; }
.cf-row { display: grid; gap: 1.25rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr)); }
.cf-end { display: flex; flex-wrap: wrap; align-items: center; gap: 1rem; }
.cf-field { display: grid; gap: .5rem; }
.cf-field span { font-size: .8rem; letter-spacing: .12em; text-transform: uppercase; }
.cf-field input, .cf-field textarea { width: 100%; font: inherit; font-size: 16px; padding: .9rem 1rem; outline: none; resize: vertical; }
.cf-topics { display: flex; flex-wrap: wrap; gap: .6rem; }
.cf-chip { cursor: pointer; padding: .55rem 1rem; font-size: .9rem; user-select: none; white-space: nowrap; }
.cf-send { cursor: pointer; padding: 1rem 2.2rem; font-size: 1rem; }

/* Rock: cream card, ink lines, rock red */
.cf--rock { font-family: var(--font-sans); color: var(--color-ink); }
.cf--rock .cf-field span { font-family: var(--font-rock); font-weight: 800; letter-spacing: .2em; }
.cf--rock input, .cf--rock textarea { background: #fff; border: 2px solid var(--color-ink); border-radius: 4px; transition: border-color .2s, box-shadow .2s; }
.cf--rock input:focus, .cf--rock textarea:focus { border-color: var(--color-red); box-shadow: 0 0 0 4px color-mix(in oklab, var(--color-red) 20%, transparent); }
.cf--rock .cf-chip { border: 2px solid var(--color-ink); border-radius: 999px; font-weight: 700; transition: background .2s, color .2s; }
.cf--rock .cf-chip.on { background: var(--color-ink); color: var(--color-gold); }
.cf--rock .cf-chip:has(:focus-visible) { outline: 2px solid var(--color-red); outline-offset: 3px; }
.cf--rock .cf-send { font: 900 1.05rem var(--font-rock); font-stretch: 75%; letter-spacing: .15em; text-transform: uppercase; background: var(--color-red); color: var(--color-cream); border-radius: 999px; box-shadow: 0 10px 30px -10px rgb(214 42 47 / .8); transition: translate .2s, background .2s; }
.cf--rock .cf-send:hover { translate: 0 -2px; background: #b9222a; }

/* Mono: hairlines on black, a single red */
.cf--mono { color: var(--color-bone); }
.cf--mono .cf-field span { color: var(--color-ash); }
.cf--mono input, .cf--mono textarea { background: transparent; color: var(--color-bone); border: 0; border-bottom: 1px solid color-mix(in oklab, var(--color-bone) 30%, transparent); padding-inline: 0; transition: border-color .2s; }
.cf--mono input:focus, .cf--mono textarea:focus { border-color: var(--color-blood); }
.cf--mono .cf-chip { border: 1px solid color-mix(in oklab, var(--color-bone) 25%, transparent); transition: background .2s, color .2s, border-color .2s; }
.cf--mono .cf-chip.on { background: var(--color-bone); color: var(--color-night); border-color: var(--color-bone); }
.cf--mono .cf-chip:has(:focus-visible) { outline: 1px solid var(--color-blood); outline-offset: 3px; }
.cf--mono .cf-send { background: var(--color-blood); color: #fff; letter-spacing: .2em; text-transform: uppercase; font-size: .85rem; transition: background .2s; }
.cf--mono .cf-send:hover { background: #b51d22; }
.cf-note { font-size: .9rem; opacity: .8; }
</style>
