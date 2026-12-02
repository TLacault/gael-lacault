// ponytail: one content file for both sides; move to a CMS only if Gaël edits it himself.
import type { T } from '~/composables/useLang'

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

type Poster = { year: number; edition: number; date: T; bands: string[]; img?: string; car: string; tone: 'teal' | 'gold' | 'navy' | 'red' }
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
const days: Record<number, number> = { 2018: 15, 2021: 18, 2023: 16, 2024: 14 }
// Real posters found so far; Gaël sends the rest in HD → public/img/posters/<year>.webp
const real = [2018, 2021, 2023]
const poster = (y: number) => `/img/posters/${y}.webp`

export const posters: Poster[] = editions.map((e, i) => ({
  year: e.year,
  edition: e.year - 2008,
  date: days[e.year] ? { fr: `${days[e.year]} sept.`, en: `Sept. ${days[e.year]}` } : { fr: 'sept.', en: 'Sept.' },
  bands: lineups[e.year] ?? ['Rock’n’roll live'],
  img: real.includes(e.year) ? poster(e.year) : undefined,
  car: cars[i % cars.length]!,
  tone: tones[i % tones.length]!,
}))

// Hover picture: the band on the Bouliac stage when a video exists, else that year's poster.
const still = (id: string) => `/img/botr/${id}.webp`
export const bands: { name: string; tag: T; year: number; img: string; star?: boolean }[] = [
  { name: 'Electric Mary', tag: { fr: 'Power rock · Australie', en: 'Power rock · Australia' }, year: 2023, img: still('lEHXtgGmCtM'), star: true },
  { name: 'The Mercury Riots', tag: { fr: 'Power rock · Los Angeles', en: 'Power rock · Los Angeles' }, year: 2023, img: still('SXmW-SlABbk') },
  { name: 'Satan Jokers', tag: { fr: 'feat. Renaud Hantson', en: 'feat. Renaud Hantson' }, year: 2021, img: still('rq1qhrLg9kQ') },
  { name: 'Patrick Rondat', tag: { fr: 'Guitar hero', en: 'Guitar hero' }, year: 2018, img: still('vgO4VodchGk') },
  { name: 'Seeds of Mary', tag: { fr: 'Power rock · France', en: 'Power rock · France' }, year: 2023, img: poster(2023) },
  { name: 'Burning Jake', tag: { fr: 'Rock sudiste · France', en: 'Southern rock · France' }, year: 2023, img: poster(2023) },
  { name: 'Back in Town', tag: { fr: 'Tribute to Thin Lizzy', en: 'Thin Lizzy tribute' }, year: 2021, img: poster(2021) },
  { name: 'Existance', tag: { fr: 'Hard rock', en: 'Hard rock' }, year: 2021, img: poster(2021) },
  { name: 'Marcellus Rex', tag: { fr: 'Power rock', en: 'Power rock' }, year: 2021, img: poster(2021) },
  { name: 'The Gutter Boys', tag: { fr: 'Rock’n’roll', en: 'Rock’n’roll' }, year: 2018, img: still('WRSqbBGjWeI') },
  { name: 'Charlaz', tag: { fr: 'Rock', en: 'Rock' }, year: 2018, img: poster(2018) },
  { name: 'Les Pas Fréquentables', tag: { fr: 'Rock · France', en: 'Rock · France' }, year: 2021, img: still('rq1qhrLg9kQ') },
  { name: 'The Twin Souls', tag: { fr: 'Rock', en: 'Rock' }, year: 2016, img: still('kbdHVatFHC0') },
  { name: 'Fuzztop', tag: { fr: 'Rock', en: 'Rock' }, year: 2017, img: still('KRegvuZeBDQ') },
]

export const SOCIAL = {
  facebook: 'https://www.facebook.com/profile.php?id=100063526571641',
  instagram: 'https://www.instagram.com/festival.botr/',
}

export const festivalVideos: { id: string; title: T; year: number }[] = [
  { id: 'Oz_yex903O0', title: { fr: 'Rencontre avec l’organisateur', en: 'Meet the organiser' }, year: 2024 },
  { id: 'lEHXtgGmCtM', title: { fr: 'Electric Mary en live', en: 'Electric Mary live' }, year: 2023 },
  { id: 'rq1qhrLg9kQ', title: { fr: 'Satan Jokers · Les Pas Fréquentables', en: 'Satan Jokers · Les Pas Fréquentables' }, year: 2021 },
  { id: 'ok3Fu78WsU4', title: { fr: 'Rock’n’roll et voitures américaines', en: 'Rock’n’roll and American cars' }, year: 2024 },
]

/* ───────────── Jeet Kune Do ───────────── */

export const lineage: { name: string; dates: T; role: T }[] = [
  { name: 'Bruce Lee', dates: { fr: '1940 – 1973', en: '1940 – 1973' }, role: { fr: 'Crée le Jun Fan Gung Fu à Seattle, puis le Jeet Kune Do.', en: 'Creates Jun Fan Gung Fu in Seattle, then Jeet Kune Do.' } },
  { name: 'Jesse Glover', dates: { fr: '1935 – 2012', en: '1935 – 2012' }, role: { fr: 'Premier élève et assistant de Bruce Lee, avec qui il s’entraîne chaque jour pendant cinq ans. Fondateur du Non Classical Gung Fu.', en: 'Bruce Lee’s first student and assistant, training with him every day for five years. Founder of Non Classical Gung Fu.' } },
  { name: 'Gaël Lacault', dates: { fr: 'depuis 1998', en: 'since 1998' }, role: { fr: 'Élève puis ami de Jesse, qu’il reçoit chez lui après les stages. Son seul élève reconnu en France.', en: 'Jesse’s student, then his friend, hosting him at home after seminars. His only recognised student in France.' } },
]

// Captions come from the Flickr titles Gaël wrote himself.
// r = width / height: each card takes its photo's own shape, so nothing gets cropped.
export const timeline: { year: string; place: T; img?: string; r?: number; text: T }[] = [
  { year: '1988', place: { fr: 'Paris', en: 'Paris' }, text: { fr: 'Commence par la boxe française. Puis le wing chun traditionnel avec Jean-Pierre Defosse, l’un des premiers Français partis aux États-Unis rapporter le savoir de Bruce Lee.', en: 'Starts with French boxing (savate). Then traditional wing chun with Jean-Pierre Defosse, one of the first Frenchmen to bring Bruce Lee’s knowledge back from the United States.' } },
  { year: '1990s', place: { fr: 'Paris', en: 'Paris' }, img: '/img/jkd/jeet-center-carter-wong.webp', r: 1.590, text: { fr: 'Au Jeet Center d’Alain Deselle, avec Carter Wong. Gaël y devient instructeur.', en: 'At Alain Deselle’s Jeet Center, with Carter Wong. Gaël becomes an instructor there.' } },
  { year: '1998', place: { fr: 'Paris', en: 'Paris' }, img: '/img/jkd/1998-chinatown-paris-glover.webp', r: 1.531, text: { fr: 'Chinatown, avec Jesse Glover, Steve Smith, Alain Deselle et J.-P. Defosse. Première rencontre, lors d’un stage de non classical gung fu.', en: 'Chinatown, with Jesse Glover, Steve Smith, Alain Deselle and J.-P. Defosse. First meeting, at a non classical gung fu seminar.' } },
  { year: '1999', place: { fr: 'Paris', en: 'Paris' }, img: '/img/jkd/1999-valera-paris.webp', r: 0.689, text: { fr: 'Jeet Kune Do chez Valera.', en: 'Jeet Kune Do at Valera’s.' } },
  { year: '1999', place: { fr: 'Paris', en: 'Paris' }, img: '/img/jkd/1999-carter-wong-paris.webp', r: 1.013, text: { fr: 'Avec Carter Wong.', en: 'With Carter Wong.' } },
  { year: '1999', place: { fr: 'Seattle', en: 'Seattle' }, img: '/img/jkd/1999-linda-lee-taky-kimura.webp', r: 1.463, text: { fr: 'Avec Linda Lee, la femme de Bruce Lee, et Taky Kimura, son assistant, au séminaire du Jun Fan Jeet Kune Do Nucleus.', en: 'With Linda Lee, Bruce Lee’s wife, and Taky Kimura, his assistant, at the Jun Fan Jeet Kune Do Nucleus seminar.' } },
  { year: '1999', place: { fr: 'Seattle', en: 'Seattle' }, img: '/img/jkd/1999-shannon-lee.webp', r: 1.478, text: { fr: 'Avec Shannon Lee, la fille de Bruce Lee : « To Gaël, peace & brotherhood ».', en: 'With Shannon Lee, Bruce Lee’s daughter: “To Gaël, peace & brotherhood”.' } },
  { year: '1999', place: { fr: 'Seattle', en: 'Seattle' }, img: '/img/jkd/1999-ted-wong-bustillo.webp', r: 1.567, text: { fr: 'Avec Ted Wong et Richard Bustillo, élèves directs de Bruce Lee.', en: 'With Ted Wong and Richard Bustillo, direct students of Bruce Lee.' } },
  { year: '1999', place: { fr: 'Seattle', en: 'Seattle' }, img: '/img/jkd/1999-tim-tackett-seattle.webp', r: 0.657, text: { fr: 'Avec Tim Tackett.', en: 'With Tim Tackett.' } },
  { year: '1999', place: { fr: 'Seattle', en: 'Seattle' }, img: '/img/jkd/1999-ecole-taky-kimura.webp', r: 1.466, text: { fr: 'Dans l’école de Taky Kimura.', en: 'In Taky Kimura’s school.' } },
  { year: '1999', place: { fr: 'Seattle', en: 'Seattle' }, img: '/img/jkd/1999-tombe-bruce-lee.webp', r: 0.710, text: { fr: 'Sur la tombe de Bruce Lee, Lake View Cemetery.', en: 'At Bruce Lee’s grave, Lake View Cemetery.' } },
  { year: '2000', place: { fr: 'Corse', en: 'Corsica' }, img: '/img/jkd/2000-flying-kick-corse.webp', r: 0.685, text: { fr: 'Flying kick, plage de Nonza.', en: 'Flying kick, Nonza beach.' } },
  { year: '2001', place: { fr: 'Amsterdam', en: 'Amsterdam' }, img: '/img/jkd/2001-dan-lee-amsterdam.webp', r: 0.678, text: { fr: 'Avec Dan Lee, élève de Bruce Lee à Los Angeles.', en: 'With Dan Lee, Bruce Lee’s student in Los Angeles.' } },
  { year: '2009', place: { fr: 'Genève', en: 'Geneva' }, img: '/img/jkd/2009-geneve-hartmann-glover.webp', r: 1.676, text: { fr: 'Chez Pierre Hartmann, avec Jesse Glover.', en: 'At Pierre Hartmann’s, with Jesse Glover.' } },
  { year: '—', place: { fr: 'Séminaire', en: 'Seminar' }, img: '/img/jkd/seminaire-glover-3.webp', r: 0.597, text: { fr: 'Jesse Glover en séminaire.', en: 'Jesse Glover teaching a seminar.' } },
  { year: '—', place: { fr: 'Séminaire', en: 'Seminar' }, img: '/img/jkd/seminaire-glover-1.webp', r: 0.670, text: { fr: 'Aux côtés de Jesse.', en: 'Alongside Jesse.' } },
  { year: '—', place: { fr: 'Chi sao', en: 'Chi sao' }, img: '/img/jkd/chi-sao-cass-magda.webp', r: 0.718, text: { fr: 'Chi sao avec Cass Magda.', en: 'Chi sao with Cass Magda.' } },
]

export const jkdVideos: { id: string; title: T }[] = [
  { id: 'VsRQof61F30', title: { fr: 'Jun Fan Gung Fu · Jeet Kune Do · Non Classical Gung Fu', en: 'Jun Fan Gung Fu · Jeet Kune Do · Non Classical Gung Fu' } },
  { id: 'CynFQNtxUa4', title: { fr: 'Du Wing Chun au JKD, avec Pierre Hartmann', en: 'From Wing Chun to JKD, with Pierre Hartmann' } },
  { id: 'lea4HQPuGYE', title: { fr: 'Mouvements de Jun Fan / Non Classical Gung Fu', en: 'Jun Fan / Non Classical Gung Fu movements' } },
]
