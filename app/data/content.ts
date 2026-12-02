// ponytail: one content file for both sides; move to a CMS only if Gaël edits it himself.

// TODO(Tim): Gaël's real address. The contact form opens a pre-filled mail to it.
export const CONTACT_EMAIL = 'contact@gael-lacault.fr'

/* ───────────── Festival ───────────── */

// PLACEHOLDER numbers (brief: "imagine them, we'll fill them in later"). 2020 = covid, no edition.
// Anchor: the 2024 edition was billed as the 18th (poster in the 2024 video).
export const editions = [
  { year: 2006, visitors: 150, cars: 25, bands: 1 },
  { year: 2007, visitors: 300, cars: 40, bands: 2 },
  { year: 2008, visitors: 450, cars: 60, bands: 2 },
  { year: 2009, visitors: 700, cars: 85, bands: 3 },
  { year: 2010, visitors: 900, cars: 110, bands: 3 },
  { year: 2011, visitors: 1200, cars: 140, bands: 3 },
  { year: 2012, visitors: 1500, cars: 170, bands: 4 },
  { year: 2013, visitors: 1900, cars: 210, bands: 4 },
  { year: 2014, visitors: 2300, cars: 250, bands: 4 },
  { year: 2015, visitors: 2800, cars: 300, bands: 5 },
  { year: 2016, visitors: 3200, cars: 340, bands: 5 },
  { year: 2017, visitors: 3700, cars: 380, bands: 5 },
  { year: 2018, visitors: 4100, cars: 420, bands: 6 },
  { year: 2019, visitors: 4600, cars: 460, bands: 6 },
  { year: 2020, visitors: 0, cars: 0, bands: 0, covid: true },
  { year: 2021, visitors: 3900, cars: 380, bands: 5 },
  { year: 2022, visitors: 5200, cars: 500, bands: 6 },
  { year: 2023, visitors: 6000, cars: 560, bands: 6 },
  { year: 2024, visitors: 6500, cars: 600, bands: 6 },
  { year: 2025, visitors: 7000, cars: 650, bands: 7 },
] as const

// Posters: Gaël is sending the HD originals. Drop each one at public/img/posters/<year>.webp and set
// `poster` below: the ring shows the real poster instead of the mock-up drawn from a video still.
const stills: Record<number, string> = {
  2015: 'Is2-xwpEevA', 2016: 'FwqSizloyYs', 2017: 'g5knwwwBdnw', 2018: 'WRSqbBGjWeI', 2019: 'P-5qLWRAcbE',
  2021: 'vgO4VodchGk', 2022: '0IV4KC5wh2w', 2023: 'lEHXtgGmCtM', 2024: 'ok3Fu78WsU4', 2025: 'PZHqg_A-Zag',
}
const heads: Record<number, string> = {
  2006: 'La première', 2017: 'Fuzztop', 2018: 'The Gutter Boys', 2021: 'Satan Jokers · Patrick Rondat',
  2022: 'Le retour', 2023: 'Electric Mary', 2025: 'Et ça continue',
}
const fill = Object.values(stills) // placeholder stills for years without footage
const tints = ['var(--color-sky)', 'var(--color-sun)', 'var(--color-pink)', 'var(--color-mint)', 'var(--color-grape)']

export const posters: { year: number; edition: number; img: string; head: string; bg: string; poster?: string }[] =
  editions.filter(e => !('covid' in e)).map((e, i) => ({
    year: e.year,
    edition: i + 1,
    img: `/img/botr/${stills[e.year] ?? fill[i % fill.length]}.webp`,
    head: heads[e.year] ?? 'American cars & rock',
    bg: tints[i % tints.length]!,
    poster: undefined, // e.g. '/img/posters/2024.webp'
  }))

// Names seen on the festival's video archive. TODO(Tim/Gaël): complete the list.
export const bands = [
  { name: 'Electric Mary', from: 'Australie', note: 'BOTR inscrit comme date officielle de leur tournée' },
  { name: 'The Mercury Riots', from: '', note: '' },
  { name: 'Satan Jokers', from: 'France', note: '' },
  { name: 'Les Pas Fréquentables', from: 'France', note: '' },
  { name: 'Patrick Rondat', from: 'France', note: 'guitar hero' },
  { name: 'The Gutter Boys', from: '', note: '' },
  { name: 'The Twin Souls', from: '', note: '' },
  { name: 'Fuzztop', from: '', note: '' },
]

export const festivalVideos = [
  { id: 'Oz_yex903O0', title: "Rencontre avec l'organisateur", year: 2024 },
  { id: 'lEHXtgGmCtM', title: 'Electric Mary en live', year: 2023 },
  { id: 'rq1qhrLg9kQ', title: 'Satan Jokers · Les Pas Fréquentables', year: 2021 },
  { id: 'ok3Fu78WsU4', title: "Rock N' Roll et voitures américaines", year: 2024 },
]

/* ───────────── Jeet Kune Do ───────────── */

export const lineage = [
  { name: 'Bruce Lee', dates: '1940 – 1973', role: 'Crée le Jun Fan Gung Fu à Seattle, puis le Jeet Kune Do.' },
  { name: 'Jesse Glover', dates: '1935 – 2012', role: 'Premier élève et assistant de Bruce Lee, avec qui il s’entraîne chaque jour pendant cinq ans. Fondateur du Non Classical Gung Fu.' },
  { name: 'Gaël Lacault', dates: 'depuis 1998', role: 'Élève puis ami de Jesse, qu’il reçoit chez lui après les stages. Son seul élève reconnu en France.' },
]

// Captions come from the Flickr titles Gaël wrote himself.
export const timeline: { year: string; place: string; img?: string; text: string }[] = [
  { year: '1988', place: 'Paris', text: 'Commence par la boxe française. Puis le wing chun traditionnel avec Jean-Pierre Defosse, l’un des premiers Français partis aux États-Unis rapporter le savoir de Bruce Lee.' },
  { year: '1990s', place: 'Paris', img: '/img/jkd/jeet-center-carter-wong.webp', text: 'Au Jeet Center d’Alain Deselle, avec Carter Wong. Gaël y devient instructeur.' },
  { year: '1998', place: 'Paris', img: '/img/jkd/1998-chinatown-paris-glover.webp', text: 'Chinatown, avec Jesse Glover, Steve Smith, Alain Deselle et J.-P. Defosse. Première rencontre, lors d’un stage de non classical gung fu.' },
  { year: '1999', place: 'Paris', img: '/img/jkd/1999-valera-paris.webp', text: 'Jeet Kune Do chez Valera.' },
  { year: '1999', place: 'Paris', img: '/img/jkd/1999-carter-wong-paris.webp', text: 'Avec Carter Wong.' },
  { year: '1999', place: 'Seattle', img: '/img/jkd/1999-linda-lee-taky-kimura.webp', text: 'Avec Linda Lee, la femme de Bruce Lee, et Taky Kimura, son assistant, au séminaire du Jun Fan Jeet Kune Do Nucleus.' },
  { year: '1999', place: 'Seattle', img: '/img/jkd/1999-shannon-lee.webp', text: 'Avec Shannon Lee, la fille de Bruce Lee : « To Gaël, peace & brotherhood ».' },
  { year: '1999', place: 'Seattle', img: '/img/jkd/1999-ted-wong-bustillo.webp', text: 'Avec Ted Wong et Richard Bustillo, élèves directs de Bruce Lee.' },
  { year: '1999', place: 'Seattle', img: '/img/jkd/1999-tim-tackett-seattle.webp', text: 'Avec Tim Tackett.' },
  { year: '1999', place: 'Seattle', img: '/img/jkd/1999-ecole-taky-kimura.webp', text: 'Dans l’école de Taky Kimura.' },
  { year: '1999', place: 'Seattle', img: '/img/jkd/1999-tombe-bruce-lee.webp', text: 'Sur la tombe de Bruce Lee, Lake View Cemetery.' },
  { year: '2000', place: 'Corse', img: '/img/jkd/2000-flying-kick-corse.webp', text: 'Flying kick, plage de Nonza.' },
  { year: '2001', place: 'Amsterdam', img: '/img/jkd/2001-dan-lee-amsterdam.webp', text: 'Avec Dan Lee, élève de Bruce Lee à Los Angeles.' },
  { year: '2009', place: 'Genève', img: '/img/jkd/2009-geneve-hartmann-glover.webp', text: 'Chez Pierre Hartmann, avec Jesse Glover.' },
  { year: '—', place: 'Séminaire', img: '/img/jkd/seminaire-glover-3.webp', text: 'Jesse Glover en séminaire.' },
  { year: '—', place: 'Séminaire', img: '/img/jkd/seminaire-glover-1.webp', text: 'Aux côtés de Jesse.' },
  { year: '—', place: 'Chi sao', img: '/img/jkd/chi-sao-cass-magda.webp', text: 'Chi sao avec Cass Magda.' },
]

export const jkdVideos = [
  { id: 'VsRQof61F30', title: 'Jun Fan Gung Fu · Jeet Kune Do · Non Classical Gung Fu' },
  { id: 'CynFQNtxUa4', title: 'Du Wing Chun au JKD, avec Pierre Hartmann' },
  { id: 'lea4HQPuGYE', title: 'Mouvements de Jun Fan / Non Classical Gung Fu' },
]
