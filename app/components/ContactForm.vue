<script setup lang="ts">
import { CONTACT_EMAIL } from '~/data/content'

// Same form on both sides, two skins. ponytail: opens a pre-filled mail; swap for a server route
// (Resend / Brevo) once there's an address and a host.
const props = defineProps<{ variant: 'rock' | 'mono'; subject: string }>()
const name = ref('')
const email = ref('')
const topic = ref(props.variant === 'rock' ? 'Organisation d’événement' : 'Cours d’essai')
const message = ref('')
const sent = ref(false)
const topics = props.variant === 'rock'
  ? ['Organisation d’événement', 'Réseau & partenaires', 'Groupes & booking', 'Autre']
  : ['Cours d’essai', 'Self-défense', 'Stage / séminaire', 'Autre']

function submit() {
  const body = `${message.value}\n\n— ${name.value} (${email.value})`
  location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`[${props.subject}] ${topic.value}`)}&body=${encodeURIComponent(body)}`
  sent.value = true
}
</script>

<template>
  <form :class="['cf', `cf--${variant}`]" @submit.prevent="submit">
    <div class="grid gap-5 md:grid-cols-2">
      <label class="cf-field"><span>Nom</span><input v-model="name" required autocomplete="name"></label>
      <label class="cf-field"><span>Email</span><input v-model="email" type="email" required autocomplete="email"></label>
    </div>
    <fieldset class="cf-topics">
      <legend class="sr-only">Sujet</legend>
      <label v-for="t in topics" :key="t" class="cf-chip" :class="{ on: topic === t }">
        <input v-model="topic" type="radio" name="topic" :value="t" class="sr-only">{{ t }}
      </label>
    </fieldset>
    <label class="cf-field"><span>Message</span><textarea v-model="message" rows="5" required /></label>
    <div class="flex flex-wrap items-center gap-4">
      <button type="submit" class="cf-send">Envoyer</button>
      <p v-if="sent" class="cf-note" role="status">Votre messagerie s’ouvre avec le message prêt à partir.</p>
    </div>
  </form>
</template>

<style scoped>
.cf { display: grid; gap: 1.5rem; }
.cf-field { display: grid; gap: .5rem; }
.cf-field span { font-size: .8rem; letter-spacing: .12em; text-transform: uppercase; }
.cf-field input, .cf-field textarea { width: 100%; font: inherit; font-size: 16px; padding: .9rem 1rem; outline: none; resize: vertical; }
.cf-topics { display: flex; flex-wrap: wrap; gap: .6rem; }
.cf-chip { cursor: pointer; padding: .55rem 1rem; font-size: .9rem; user-select: none; }
.cf-send { cursor: pointer; padding: 1rem 2.2rem; font-size: 1rem; }

/* Rock: ink outlines, hard shadows, Memphis colours */
.cf--rock { font-family: var(--font-sans); color: var(--color-ink); }
.cf--rock .cf-field span { font-family: var(--font-rock); font-weight: 800; }
.cf--rock input, .cf--rock textarea { background: #fff; border: 3px solid var(--color-ink); box-shadow: 4px 4px 0 var(--color-ink); transition: box-shadow .15s, transform .15s; }
.cf--rock input:focus, .cf--rock textarea:focus { box-shadow: 4px 4px 0 var(--color-pink); transform: translate(-2px, -2px); }
.cf--rock .cf-chip { border: 3px solid var(--color-ink); background: #fff; font-weight: 700; border-radius: 999px; transition: background .15s, transform .15s; }
.cf--rock .cf-chip.on { background: var(--color-sun); transform: rotate(-2deg); }
.cf--rock .cf-chip:has(:focus-visible) { outline: 3px solid var(--color-grape); outline-offset: 3px; }
.cf--rock .cf-send { font-family: var(--font-rock); font-weight: 900; font-stretch: 115%; text-transform: uppercase; background: var(--color-pink); border: 3px solid var(--color-ink); box-shadow: 6px 6px 0 var(--color-ink); transition: transform .15s, box-shadow .15s; }
.cf--rock .cf-send:hover { transform: translate(-3px, -3px); box-shadow: 9px 9px 0 var(--color-ink); }
.cf--rock .cf-send:active { transform: translate(4px, 4px); box-shadow: 2px 2px 0 var(--color-ink); }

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
