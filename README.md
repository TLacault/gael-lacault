# Gaël Lacault

Two-sided portfolio for Gaël Lacault, in French and English.

- **`/festival`**: Bouliac On The Rock, the American cars and rock festival he founded and ran near Bordeaux
  (16 editions, 2009–2024). Pitches him as an event organiser: teams, promotion, planning, network.
- **`/jeet-kune-do`**: his martial arts path, as Jesse Glover's representative for France (Jesse Glover was
  Bruce Lee's first student), and his outdoor classes in Manhattan.
- **`/`**: a split entry page with one half for each side.

## Stack

Nuxt 4 · Vue 3 · Tailwind 4 · GSAP (ScrollTrigger, SplitText) · Lenis · motion-v. No backend: the contact
form opens a pre-filled email.

## Run it

```sh
pnpm install
pnpm dev            # http://localhost:3000
pnpm generate       # static build in .output/public
npx vitest run      # unit tests
```

Visual checks (system Chrome, dev server running):

```sh
LANG_SITE=en node test/shoot.mjs http://localhost:3000   # screenshots of every page, 1440 and 390 px → test/shots/
node test/interact.mjs http://localhost:3000              # language switch + hover previews
```

## Where things live

| What | Where |
|---|---|
| All content (editions, posters, bands, timeline, contacts, social links) | `app/data/content.ts` |
| Pages | `app/pages/index.vue`, `festival.vue`, `jeet-kune-do.vue` |
| 3D poster ring, growth chart, cursor picture, form | `app/components/` |
| Reusable effects (horizontal scroll, marquee, scroll cue) | `app/components/fx/` |
| Language | `app/composables/useLang.ts`, `app/plugins/lang.client.ts`, `LangSwitch.vue` |
| GSAP + Lenis setup | `app/plugins/motion.client.ts`, `app/composables/useGsap.ts` |
| Images | `public/img/` (`posters/`, `botr/`, `bg/`, `fx/` cutouts, `jkd/`) |
| Source material (brief, book pages, Jesse Glover's letter) | `docs/` |

## Languages

Text is written inline as `t('français', 'English')`; data carries `{ fr, en }` pairs read with `tr()`.
First visit: French for French browsers, English otherwise. A click on the FR/EN switch is remembered
(`localStorage.lang`) and cross-fades the page through a View Transition.

## Updating content

- **A real poster:** save it as `public/img/posters/<year>.webp` and add the year to `real` in
  `app/data/content.ts`. Years not in `real` show a mock-up in the posters' style.
- **Festival numbers** (visitors, cars, bands per year) are placeholders in `editions`.
- **Line-ups** per year: `lineups`. Bands and their hover pictures: `bands`.
- **Contacts and social links:** `CONTACT` and `SOCIAL`.

## Credits

Guitar and microphone cutouts from Wikimedia Commons: Anil Öztas (CC BY 4.0), Auge=mit (CC BY-SA 4.0),
Porius (CC BY 3.0), ZngZng (public domain), Holger Ellgaard (CC BY-SA 3.0). Festival photos are taken from
the festival's video archive. Martial arts photos come from Gaël's Flickr and from *Bruce Lee entre wing chun et
jeet kune do* (Jesse Glover, French edition, Guy Trédaniel).
