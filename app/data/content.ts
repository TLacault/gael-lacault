// ponytail: one content file for both sides; move to a CMS only if Gaël edits it himself.

export const CONTACT = {
  email: 'lacaultgael@gmail.com',
  phoneFr: { label: '+33 7 81 85 40 39', href: 'tel:+33781854039' },
  phoneUs: { label: '+1 (347) 209-2977', href: 'tel:+13472092977' },
}
export const CONTACT_EMAIL = CONTACT.email

/* ───────────── Festival ───────────── */

// Edition numbers come from the real posters: 2018 = 10e, 2021 = 13e, 2023 = 15e → 1st edition in 2009.
// Visitors / cars / bands are PLACEHOLDERS (brief: "imagine them"). 2020 shown as the covid gap.
export const editions = [
  { year: 2009, visitors: 300, cars: 40, bands: 1 },
  { year: 2010, visitors: 600, cars: 70, bands: 2 },
  { year: 2011, visitors: 900, cars: 100, bands: 2 },
  { year: 2012, visitors: 1300, cars: 140, bands: 3 },
  { year: 2013, visitors: 1700, cars: 180, bands: 3 },
  { year: 2014, visitors: 2200, cars: 230, bands: 3 },
  { year: 2015, visitors: 2700, cars: 280, bands: 4 },
  { year: 2016, visitors: 3200, cars: 330, bands: 4 },
  { year: 2017, visitors: 3800, cars: 380, bands: 4 },
  { year: 2018, visitors: 4300, cars: 420, bands: 3 },
  { year: 2019, visitors: 4800, cars: 460, bands: 4 },
  { year: 2020, visitors: 0, cars: 0, bands: 0, covid: true },
  { year: 2021, visitors: 4200, cars: 400, bands: 4 },
  { year: 2022, visitors: 5500, cars: 500, bands: 5 },
  { year: 2023, visitors: 6500, cars: 580, bands: 5 },
  { year: 2024, visitors: 7000, cars: 620, bands: 5 },
] as const

type Poster = { year: number; edition: number; date: string; bands: string[]; img?: string; car: string; tone: 'teal' | 'gold' | 'navy' | 'red' }
const cars = ['charger', 'camaro', 'mustang', 'cadillac', 'hotrod']
const tones: Poster['tone'][] = ['teal', 'gold', 'navy', 'red']
// Known line-ups (from the posters and the video archive). TODO(Gaël): fill the other years.
const lineups: Record<number, string[]> = {
  2016: ['The Twin Souls'],
  2017: ['Fuzztop'],
  2018: ['Charlaz', 'Patrick Rondat', 'The Gutter Boys'],
  2021: ['Satan Jokers', 'Existance', 'Back in Town', 'Marcellus Rex'],
  2023: ['Electric Mary', 'The Mercury Riots', 'Patrick Rondat', 'Seeds of Mary', 'Burning Jake'],
}
const dates: Record<number, string> = { 2018: '15 sept.', 2021: '18 sept.', 2023: '16 sept.', 2024: '14 sept.' }
// Real posters found so far; Gaël sends the rest in HD → public/img/posters/<year>.webp
const real = [2018, 2021, 2023]

export const posters: Poster[] = editions.map((e, i) => ({
  year: e.year,
  edition: e.year - 2008,
  date: dates[e.year] ?? 'sept.',
  bands: lineups[e.year] ?? ['Rock’n’roll live'],
  img: real.includes(e.year) ? `/img/posters/${e.year}.webp` : undefined,
  car: cars[i % cars.length]!,
  tone: tones[i % tones.length]!,
}))

// Names seen on the festival's video archive. TODO(Tim/Gaël): complete the list.
export const bands = [
  { name: 'Electric Mary', tag: 'Power rock · Australie', year: 2023, star: true },
  { name: 'The Mercury Riots', tag: 'Power rock · Los Angeles', year: 2023 },
  { name: 'Satan Jokers', tag: 'feat. Renaud Hantson', year: 2021 },
  { name: 'Patrick Rondat', tag: 'Guitar hero', year: 2018 },
  { name: 'Seeds of Mary', tag: 'Power rock · France', year: 2023 },
  { name: 'Burning Jake', tag: 'Rock sudiste · France', year: 2023 },
  { name: 'Back in Town', tag: 'Tribute to Thin Lizzy', year: 2021 },
  { name: 'Existance', tag: 'Hard rock', year: 2021 },
  { name: 'Marcellus Rex', tag: 'Power rock', year: 2021 },
  { name: 'The Gutter Boys', tag: '', year: 2018 },
  { name: 'Charlaz', tag: '', year: 2018 },
  { name: 'Les Pas Fréquentables', tag: '', year: 2021 },
  { name: 'The Twin Souls', tag: '', year: 2016 },
  { name: 'Fuzztop', tag: '', year: 2017 },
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
