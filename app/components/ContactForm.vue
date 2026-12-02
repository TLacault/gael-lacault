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
