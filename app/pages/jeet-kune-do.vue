<script setup lang="ts">
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { CONTACT, jkdVideos, lineage, timeline } from '~/data/content'

useHead({ title: 'Jeet Kune Do · Gaël Lacault', htmlAttrs: { style: '--sb-thumb:#d3262b;--sb-track:#0d0d0c' } })

const { t, tr, lang } = useLang()
const root = ref<HTMLElement>()
const tlIndex = ref(0)
const preview = ref<string | null>(null)

const techniques = [
  { name: { fr: 'Rafales de directs', en: 'Chain punches' }, sub: { fr: 'chain punches', en: 'straight blasts' }, img: '/img/jkd/tech/rafales.webp', d: { fr: 'De très longues séries, comme les pratiquait Bruce au début des années 1960, jusqu’à ce que le geste devienne une seconde nature.', en: 'Very long series, the way Bruce trained them in the early 1960s, until the move becomes second nature.' } },
  { name: { fr: 'Guap choi', en: 'Guap choi' }, sub: { fr: 'revers de poing', en: 'backfist' }, img: '/img/jkd/tech/guap-choi.webp', d: { fr: 'Le revers destructeur qui rendait Jesse imparable. Travaillé en séries de plusieurs milliers de frappes.', en: 'The devastating backfist that made Jesse unstoppable. Drilled in series of several thousand strikes.' } },
  { name: { fr: 'Biu jee', en: 'Biu jee' }, sub: { fr: 'frappe des doigts aux yeux', en: 'finger jab to the eyes' }, img: '/img/jkd/tech/biu-jee.webp', d: { fr: 'L’arme favorite de Bruce et de Jesse : éviter le rapport de force, être explosif, précis, et finir vite. Travaillé avec masques de protection.', en: 'Bruce’s and Jesse’s favourite weapon: no contest of strength, just explosive, precise, and over fast. Trained with protective goggles.' } },
  { name: { fr: 'Chi sao', en: 'Chi sao' }, sub: { fr: 'mains collantes', en: 'sticking hands' }, img: '/img/jkd/tech/chi-sao.webp', d: { fr: 'Version Bruce Lee, transmise par Jesse : une pression constante vers l’avant, plus forte qu’en wing chun, pour rentrer dans la frappe beaucoup plus vite.', en: 'Bruce Lee’s version, passed on by Jesse: constant forward pressure, stronger than in wing chun, to get into the strike much faster.' } },
]

const reasons = [
  { t: { fr: 'Vous saurez frapper', en: 'You’ll know how to hit' }, d: { fr: 'Des gestes simples et directs, répétés jusqu’à l’automatisme, pour neutraliser vite. Pas de chorégraphie, pas de forme figée.', en: 'Simple, direct moves, repeated until they’re automatic, to end things fast. No choreography, no fixed forms.' } },
  { t: { fr: 'Ça s’adapte à vous', en: 'It adapts to you' }, d: { fr: 'Le non classical gung fu part de votre morphologie et de vos qualités. Pas besoin d’être jeune, grand ou souple.', en: 'Non classical gung fu starts from your build and your strengths. You don’t need to be young, tall or flexible.' } },
  { t: { fr: 'Une lignée directe', en: 'A direct lineage' }, d: { fr: 'Bruce Lee → Jesse Glover → Gaël. Ce qu’il enseigne vient de la source, sans intermédiaire.', en: 'Bruce Lee → Jesse Glover → Gaël. What he teaches comes straight from the source.' } },
  { t: { fr: 'Pas besoin d’être athlète', en: 'No athletes required' }, d: { fr: 'Comme Jesse, Gaël n’entraîne pas des champions mais quiconque a soif d’apprendre et de progresser.', en: 'Like Jesse, Gaël doesn’t train champions but anyone eager to learn and improve.' } },
]

function onTimeline(tween: gsap.core.Tween) {
  tween.eventCallback('onUpdate', () => (tlIndex.value = Math.min(timeline.length - 1, Math.floor(tween.progress() * timeline.length))))
  gsap.utils.toArray<HTMLElement>('.tl-img img', root.value).forEach((img) => {
    gsap.fromTo(img, { xPercent: -3 }, { xPercent: 3, ease: 'none', scrollTrigger: { trigger: img.parentElement, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } })
  })
}

// statement: words light up as you read. Rebuilt when the language changes (new words to split).
let statementFx: { revert: () => void } | undefined
function buildStatement() {
  statementFx?.revert()
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const split = SplitText.create(root.value!.querySelector('.statement-text')!, { type: 'words' })
  const tw = gsap.fromTo(split.words, { opacity: 0.15 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: '.statement-text', start: 'clamp(top 80%)', end: 'clamp(bottom 50%)', scrub: 0.5 } })
  statementFx = { revert: () => { tw.scrollTrigger?.kill(); tw.kill(); split.revert() } }
}
watch(lang, async () => { await nextTick(); buildStatement() })

// Touch screens: the timeline is a native swipe row (no pin), so the counter follows the swipe, and
// photos and videos come into colour when they reach the screen instead of on hover.
onMounted(() => {
  const row = root.value!.querySelector<HTMLElement>('#parcours .fx-hscroll')
  const cards = [...root.value!.querySelectorAll<HTMLElement>('.tl-card')]
  const onSwipe = () => {
    const x = row!.scrollLeft + row!.clientWidth * 0.35
    let i = cards.findIndex(c => c.offsetLeft + c.offsetWidth > x)
    if (i < 0) i = cards.length - 1
    tlIndex.value = i
  }
  row?.addEventListener('scroll', onSwipe, { passive: true })
  const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('in-view', e.isIntersecting)), { threshold: 0.6 })
  root.value!.querySelectorAll('.tl-card, .vid').forEach(el => io.observe(el))
  onBeforeUnmount(() => { row?.removeEventListener('scroll', onSwipe); io.disconnect() })
})
onBeforeUnmount(() => statementFx?.revert())

useGsap(root, (mm) => {
  buildStatement()
  mm.add(MOTION_OK, () => {
    // hero: the photo settles, the title rises line by line
    gsap.fromTo('.hero-img', { scale: 1.18, filter: 'grayscale(1) brightness(.2)' }, { scale: 1, filter: 'grayscale(1) brightness(.62)', duration: 2.2, ease: 'power3.out' })
    gsap.to('.hero-img', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } })

    // lineage: the red thread draws itself, each name arrives as it reaches it
    gsap.fromTo('.lin-thread', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.lin-wrap', start: 'top 70%', end: 'bottom 60%', scrub: 0.5 } })
    gsap.utils.toArray<HTMLElement>('.lin-item').forEach((el) => {
      gsap.fromTo(el, { opacity: 0, x: -40 }, { opacity: 1, x: 0, ease: 'power2.out', scrollTrigger: { trigger: el, ...REVEAL } })
    })

    // the letter: the proof line gets circled in red as the letter scrolls by
    gsap.fromTo('.mark-line', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', ease: 'power2.out', scrollTrigger: { trigger: '.letter-doc', start: 'top 60%', end: 'center 50%', scrub: 0.5 } })
    gsap.fromTo('.mark-sign', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', ease: 'power2.out', scrollTrigger: { trigger: '.letter-doc', start: 'center 60%', end: 'bottom 70%', scrub: 0.5 } })

    gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
      gsap.fromTo(el, { y: 50, opacity: 0 }, { y: 0, opacity: 1, ease: 'power2.out', scrollTrigger: { trigger: el, ...REVEAL } })
    })
    gsap.utils.toArray<HTMLElement>('.reason').forEach((el) => {
      gsap.fromTo(el.querySelector('.reason-n'), { yPercent: 100 }, { yPercent: 0, ease: 'power2.out', scrollTrigger: { trigger: el, ...REVEAL } })
    })
  })
})
</script>

<template>
  <div ref="root" class="jkd">
    <header class="nav">
      <NuxtLink to="/" class="nav-home">Gaël Lacault</NuxtLink>
      <nav class="nav-links" :aria-label="t('Sections', 'Sections')">
        <a href="#lignee">{{ t('Lignée', 'Lineage') }}</a><a href="#parcours">{{ t('Parcours', 'Journey') }}</a><a href="#preuves">{{ t('Preuves', 'Proof') }}</a><a href="#cours">{{ t('Cours à NYC', 'NYC classes') }}</a><a href="#contact">Contact</a>
      </nav>
      <div class="nav-end">
        <LangSwitch class="nav-lang" />
        <NuxtLink to="/festival" class="nav-other"><span class="long">Bouliac On The Rock</span><span class="short">{{ t('Festival', 'Festival') }}</span> →</NuxtLink>
      </div>
    </header>

    <!-- HERO -->
    <section class="hero section">
      <img class="hero-img" src="/img/jkd/2000-flying-kick-corse.webp" :alt="t('Gaël Lacault en coup de pied sauté, plage de Nonza, Corse, 2000', 'Gaël Lacault mid flying kick, Nonza beach, Corsica, 2000')">
      <div class="hero-shade" aria-hidden="true" />
      <div class="hero-copy">
        <p class="kicker">Jun Fan Gung Fu · Jeet Kune Do · Non Classical Gung Fu</p>
        <h1 class="hero-title"><span class="ln"><span>Jeet</span></span> <span class="ln"><em>Kune Do</em></span></h1>
        <p class="hero-sub">{{ t('Gaël Lacault, représentant de Jesse Glover, premier élève de Bruce Lee, pour la France.', 'Gaël Lacault, France’s representative of Jesse Glover, Bruce Lee’s first student.') }} <br>{{ t('Aujourd’hui à New York.', 'Now teaching in New York.') }}</p>
      </div>
      <p class="hero-cap">{{ t('Nonza, Corse, 2000', 'Nonza, Corsica, 2000') }}</p>
      <FxScrollCue class="hero-cue" :label="t('Défiler', 'Scroll')" />
    </section>

    <!-- STATEMENT -->
    <section class="statement section">
      <p :key="lang" class="statement-text">{{ t('En 1959, à Seattle, un jeune homme de Hong Kong donne ses premiers cours dans un parc. Son tout premier élève s’appelle Jesse Glover. Pendant cinq ans, ils s’entraînent chaque jour. Quarante ans plus tard, Jesse transmet à son tour ce qu’il a appris, et ne reconnaîtra qu’un seul élève en France.', 'Seattle, 1959. A young man from Hong Kong teaches his first lessons in a park. His very first student is Jesse Glover. For five years they train every single day. Forty years later, Jesse passes on what he learned, and recognises only one student in France.') }}</p>
    </section>

    <!-- LINEAGE -->
    <section id="lignee" class="lin section">
      <div class="wrap lin-grid">
        <div class="lin-side">
          <p class="kicker">{{ t('La lignée', 'The lineage') }}</p>
          <h2 class="h2">{{ t('Trois noms,', 'Three names,') }}<br><em>{{ t('une seule ligne', 'one line') }}</em></h2>
          <figure class="lin-photo" data-reveal>
            <img src="/img/jkd/gael-portrait.webp" :alt="t('Gaël Lacault, portrait publié dans le livre consacré à Jesse Glover', 'Gaël Lacault, portrait printed in the book about Jesse Glover')" loading="lazy">
            <figcaption>{{ t('Gaël Lacault, portrait publié dans le livre, p. 160', 'Gaël Lacault, portrait from the book, p. 160') }}</figcaption>
          </figure>
          <figure class="lin-photo lin-photo--archive" data-reveal>
            <img src="/img/jkd/1960-bruce-lee-jesse-glover.webp" :alt="t('Jesse Glover, Bruce Lee et Ed Hart dans l’appartement de Jesse, Seattle, décembre 1960', 'Jesse Glover, Bruce Lee and Ed Hart in Jesse’s apartment, Seattle, December 1960')" loading="lazy">
            <figcaption>{{ t('Jesse Glover, Bruce Lee et Ed Hart (poing levé), appartement de Jesse, Seattle, décembre 1960', 'Jesse Glover, Bruce Lee and Ed Hart (fist raised), Jesse’s apartment, Seattle, December 1960') }}</figcaption>
          </figure>
        </div>
        <div class="lin-wrap">
          <span class="lin-thread" aria-hidden="true" />
          <ol class="lin-list">
            <li v-for="(l, i) in lineage" :key="l.name" class="lin-item" :class="{ me: i === 2 }">
              <span class="lin-dot" aria-hidden="true" />
              <p class="lin-dates">{{ tr(l.dates) }}</p>
              <p class="lin-name">{{ l.name }}</p>
              <p class="lin-role">{{ tr(l.role) }}</p>
            </li>
          </ol>
        </div>
      </div>
    </section>

    <!-- TIMELINE -->
    <section id="parcours" class="tl">
      <FxHorizontalScroll @ready="onTimeline">
        <template #head>
          <div class="tl-head">
            <h2 class="h2">{{ t('Le parcours,', 'The journey,') }} <em>{{ t('en photos', 'in pictures') }}</em></h2>
            <p class="tl-count" aria-hidden="true"><b>{{ String(tlIndex + 1).padStart(2, '0') }}</b> / {{ timeline.length }}</p>
          </div>
        </template>
        <figure v-for="(it, i) in timeline" :key="i" class="tl-card" :style="{ '--r': it.r ?? 0.8 }">
          <div v-if="it.img" class="tl-img"><img :src="it.img" :alt="tr(it.text)" loading="lazy"></div>
          <div v-else class="tl-img tl-img--text" aria-hidden="true"><span>{{ it.year }}</span></div>
          <figcaption>
            <p class="tl-year">{{ it.year }}<span>{{ tr(it.place) }}</span></p>
            <p class="tl-text">{{ tr(it.text) }}</p>
          </figcaption>
        </figure>
      </FxHorizontalScroll>
    </section>

    <!-- METHOD -->
    <section class="method section">
      <div class="wrap">
        <p class="kicker">{{ t('Ce qu’on travaille', 'What we train') }}</p>
        <h2 class="h2" data-reveal>{{ t('Des gestes simples,', 'Simple moves,') }}<br><em>{{ t('répétés des milliers de fois', 'repeated thousands of times') }}</em></h2>
        <ol class="tech" @pointerleave="preview = null">
          <li v-for="(it, i) in techniques" :key="i" class="tech-row" data-reveal @pointerenter="preview = it.img">
            <span class="tech-i">{{ String(i + 1).padStart(2, '0') }}</span>
            <p class="tech-name">{{ tr(it.name) }}<span>{{ tr(it.sub) }}</span></p>
            <p class="tech-d">{{ tr(it.d) }}</p>
            <img class="tech-thumb" :src="it.img" alt="" loading="lazy">
          </li>
        </ol>
        <HoverPreview :src="preview" tone="mono" />
        <blockquote class="method-quote" data-reveal>
          {{ t('« Quand on sort de nos cours, que ce soit chez Pierre ou chez moi, en général, les gens savent comment frapper et mettre quelqu’un K.-O. assez rapidement. »', '“When people leave our classes, whether at Pierre’s or mine, they generally know how to hit and put someone down pretty quickly.”') }}
          <cite>{{ t('Gaël Lacault, entretien avec Christophe Champclaux', 'Gaël Lacault, interviewed by Christophe Champclaux') }}</cite>
        </blockquote>
      </div>
    </section>

    <!-- PROOF -->
    <section id="preuves" class="proof section">
      <div class="wrap proof-grid">
        <div class="proof-copy">
          <p class="kicker">{{ t('La preuve écrite', 'In his own hand') }}</p>
          <h2 class="h2">“In France,<br><em>Gaël Lacault</em>”</h2>
          <p class="proof-p" data-reveal>{{ t('De sa main, Jesse Glover dresse la liste des élèves d’Europe qui ont intégré à leur pratique ce qu’il appelle le Non-Classical Gung Fu. Allemagne, Suisse, Royaume-Uni : plusieurs noms par pays. Pour la France, un seul.', 'In his own handwriting, Jesse Glover lists the European students who have built what he calls Non-Classical Gung Fu into their practice. Germany, Switzerland, the UK: several names each. For France, just one.') }}</p>
          <blockquote class="proof-quote" data-reveal>
            “The people listed below are people in Europe and the UK who have incorporated parts of the process that I call Non-Classical Gung Fu into their approach to martial arts practice and training.”
            <cite>{{ t('Jesse K. Glover, fondateur du Non-Classical Gung Fu', 'Jesse K. Glover, founder of Non-Classical Gung Fu') }}</cite>
          </blockquote>
        </div>
        <figure class="letter-doc">
          <img src="/img/jkd/lettre-jesse-glover.webp" :alt="t('Lettre manuscrite de Jesse Glover listant ses élèves européens reconnus, dont Gaël Lacault pour la France', 'Handwritten letter by Jesse Glover listing his recognised European students, with Gaël Lacault for France')" loading="lazy">
          <span class="mark-line" aria-hidden="true" />
          <span class="mark-sign" aria-hidden="true" />
          <figcaption>{{ t('Annexe du livre, p. 167', 'Appendix of the book, p. 167') }}</figcaption>
        </figure>
      </div>

      <div class="wrap book">
        <figure class="book-page" data-reveal><img src="/img/jkd/livre-p160.webp" :alt="t('Page 160 du livre : Gaël Lacault, instructeur de non classical gung fu et de jun fan jeet kune do', 'Page 160 of the book: Gaël Lacault, non classical gung fu and jun fan jeet kune do instructor')" loading="lazy"></figure>
        <div class="book-copy" data-reveal>
          <p class="kicker">{{ t('Dans le livre, p. 160', 'In the book, p. 160') }}</p>
          <p class="book-quote">{{ t('« La première fois que j’ai rencontré Jesse Glover, c’était en 1998 lors d’un stage de non classical gung fu à Paris. […] Puis nous nous sommes revus en 1999 dans son fief, à Seattle, lors d’un séminaire organisé par le Jun Fan Jeet Kune Do Nucleus, fondé par la femme et la fille de Bruce Lee. »', '“I first met Jesse Glover in 1998, at a non classical gung fu seminar in Paris. […] We met again in 1999 on his home turf in Seattle, at a seminar run by the Jun Fan Jeet Kune Do Nucleus, founded by Bruce Lee’s wife and daughter.”') }}</p>
          <p class="book-sign">Gaël Lacault</p>
          <p class="book-more">{{ t('« L’efficacité de Jesse mais également son explosivité et sa fluidité malgré son âge m’avaient sidéré. »', '“Jesse’s efficiency, and his explosiveness and fluidity despite his age, left me stunned.”') }}</p>
        </div>
      </div>

      <div class="wrap interview" data-reveal>
        <p class="kicker">{{ t('Rencontre avec Pierre Hartmann et Gaël Lacault, p. 164', 'Interview with Pierre Hartmann and Gaël Lacault, p. 164') }}</p>
        <p class="iv-src"><em>Bruce Lee entre wing chun et jeet kune do</em>, Jesse Glover, {{ t('édition française (Guy Trédaniel), entretien par Christophe Champclaux.', 'French edition (Guy Trédaniel), interview by Christophe Champclaux.') }}</p>
        <div class="iv-grid">
          <blockquote>{{ t('« J’étais souvent avec lui après les stages, on se retrouvait souvent tous les deux à la maison. Il y avait un côté familial avec lui qui était important. […] C’était un membre de la famille à part entière. »', '“I was often with him after the seminars, the two of us at home. There was a family side to him that mattered. […] He was a full member of the family.”') }}</blockquote>
          <blockquote>{{ t('« Peu de gens le savent, mais Jesse avait beaucoup d’humour et aimait la musique, notamment James Brown… »', '“Few people know it, but Jesse had a great sense of humour and loved music, James Brown especially…”') }}</blockquote>
          <blockquote class="iv-last">{{ t('« Merci pour ton leg Jesse ! Comme tu aimais à le répéter :', '“Thank you for your legacy, Jesse! As you loved to say:') }} <em>Life is good.</em> {{ t('»', '”') }}</blockquote>
        </div>
      </div>
    </section>

    <!-- TODAY -->
    <section id="cours" class="today section">
      <div class="today-hero">
        <img src="/img/jkd/club-bouliac-hartmann.webp" :alt="t('Pierre Hartmann et Gaël Lacault au centre, avec les élèves du club de Bouliac', 'Pierre Hartmann and Gaël Lacault in the middle, with the students of the Bouliac club')" loading="lazy">
        <div class="today-hero-copy">
          <p class="kicker">{{ t('Aujourd’hui', 'Today') }}</p>
          <h2 class="h2">{{ t('De Bouliac', 'From Bouliac') }}<br><em>{{ t('à Manhattan', 'to Manhattan') }}</em></h2>
          <p>{{ t('Pendant des années, Gaël a enseigné le non classical gung fu et le jun fan jeet kune do dans son club de Bouliac, près de Bordeaux, avec des stages aux côtés de Pierre Hartmann. Il vit aujourd’hui à New York et y ouvre ses premiers cours.', 'For years Gaël taught non classical gung fu and jun fan jeet kune do at his club in Bouliac, near Bordeaux, running seminars alongside Pierre Hartmann. He now lives in New York, where he’s starting his first classes.') }}</p>
        </div>
      </div>
      <p class="today-cap">{{ t('Le club de Bouliac : Pierre Hartmann et Gaël au centre, avec les élèves.', 'The Bouliac club: Pierre Hartmann and Gaël in the middle, with the students.') }}</p>
      <div class="wrap">
        <div class="park" data-reveal>
          <p class="park-year">1959</p>
          <div>
            <p class="park-t">{{ t('Les premiers cours', 'The first classes') }} <em>{{ t('se donnent dehors', 'happen outdoors') }}</em></p>
            <p class="park-d">{{ t('Comme Bruce Lee à Seattle, qui enseignait dans un parc avant d’avoir une salle, Gaël commence en plein air, à Manhattan. Le lieu sera choisi avec les premiers élèves. Petits groupes, le travail se fait au contact : chi sao, rafales, déplacements.', 'Just like Bruce Lee in Seattle, who taught in a park before he had a school, Gaël starts outdoors in Manhattan. The spot will be picked with the first students. Small groups, hands-on work: chi sao, chain punches, footwork.') }}</p>
          </div>
        </div>
        <h3 class="h3" data-reveal>{{ t('Pourquoi venir essayer', 'Why give it a try') }}</h3>
        <ol class="reasons">
          <li v-for="(r, i) in reasons" :key="i" class="reason">
            <span class="reason-clip"><span class="reason-n">{{ String(i + 1).padStart(2, '0') }}</span></span>
            <p class="reason-t">{{ tr(r.t) }}</p>
            <p class="reason-d">{{ tr(r.d) }}</p>
          </li>
        </ol>
        <div class="practical" data-reveal>
          <p><span>{{ t('Où', 'Where') }}</span>{{ t('Manhattan, New York · en plein air, lieu à choisir ensemble', 'Manhattan, New York · outdoors, spot picked together') }}</p>
          <p><span>{{ t('Qui', 'Who') }}</span>{{ t('Adultes, débutants bienvenus', 'Adults, beginners welcome') }}</p>
          <p><span>{{ t('Quand', 'When') }}</span>{{ t('Créneaux fixés avec les premiers élèves', 'Times set with the first students') }}</p>
          <p><span>{{ t('Langues', 'Languages') }}</span>English · Français</p>
        </div>
      </div>
    </section>

    <!-- VIDEOS -->
    <section class="vids section">
      <div class="wrap">
        <h2 class="h2" data-reveal>{{ t('En mouvement', 'In motion') }}</h2>
        <div class="vid-grid">
          <figure v-for="(v, i) in jkdVideos" :key="v.id" class="vid" :class="{ big: i === 0 }" data-reveal>
            <YtFacade :id="v.id" :title="tr(v.title)">
              <span class="vid-play" aria-hidden="true" />
            </YtFacade>
            <figcaption>{{ tr(v.title) }}</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <!-- CONTACT -->
    <section id="contact" class="contact section">
      <div class="wrap contact-grid">
        <div>
          <p class="kicker">Contact</p>
          <h2 class="h2">{{ t('Un cours', 'Book a') }}<br><em>{{ t('d’essai ?', 'trial class') }}</em></h2>
          <p class="contact-lede">{{ t('Écrivez ou appelez Gaël : il cherche ses premiers élèves à New York et vous répond avec le lieu et l’heure du premier cours.', 'Write or call Gaël: he’s looking for his first New York students and will reply with the time and place of the first class.') }}</p>
          <ul class="direct">
            <li><span>Email</span><a :href="`mailto:${CONTACT.email}`">{{ CONTACT.email }}</a></li>
            <li><span>France</span><a :href="CONTACT.phoneFr.href">{{ CONTACT.phoneFr.label }}</a></li>
            <li><span>USA</span><a :href="CONTACT.phoneUs.href">{{ CONTACT.phoneUs.label }}</a></li>
          </ul>
        </div>
        <ContactForm variant="mono" subject="Jeet Kune Do" />
      </div>
    </section>

    <footer class="foot">
      <span>© Gaël Lacault</span>
      <NuxtLink to="/festival">{{ t('L’autre facette : Bouliac On The Rock →', 'The other side: Bouliac On The Rock →') }}</NuxtLink>
    </footer>
  </div>
</template>

<style scoped>
.jkd { background: var(--color-night); color: var(--color-bone); }
.jkd ::selection { background: var(--color-blood); color: #fff; }
.wrap { width: min(1240px, 90vw); margin-inline: auto; }
.kicker { font-size: .72rem; letter-spacing: .35em; text-transform: uppercase; color: var(--color-blood); margin-bottom: 1.4rem; }
.h2 { font: 400 clamp(2.6rem, 6vw, 5.6rem)/.95 var(--font-serif); letter-spacing: -.02em; }
.h2 em, .hero-title em { font-style: italic; }
.h3 { font: italic 400 clamp(1.8rem, 3vw, 2.6rem) var(--font-serif); margin: 6rem 0 2rem; }

.nav { position: fixed; z-index: 50; top: 0; left: 0; right: 0; display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: 1.2rem 5vw; font-size: .72rem; letter-spacing: .25em; text-transform: uppercase; mix-blend-mode: difference; color: #fff; }
.nav-home { font: italic 400 1.1rem var(--font-serif); letter-spacing: .02em; text-transform: none; }
.nav-links { display: flex; gap: 2rem; }
.nav-end { display: flex; align-items: center; gap: 1rem; }
.nav-lang { --ls-on: #fff; --ls-on-text: #000; }
.nav-other { white-space: nowrap; }
.nav a { transition: opacity .2s; } .nav-links a:hover { opacity: .6; }
@media (max-width: 860px) { .nav-links { display: none; } }
.nav-home { white-space: nowrap; }
.nav-other .short { display: none; }
@media (max-width: 520px) { .nav-other .long { display: none; } .nav-other .short { display: inline; } .nav-end { gap: .5rem; } }

.hero { position: relative; height: 100dvh; overflow: hidden; display: flex; align-items: flex-end; }
.hero-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 35%; filter: grayscale(1) brightness(.62); }
.hero-shade { position: absolute; inset: 0; background: linear-gradient(to top, var(--color-night), transparent 55%), radial-gradient(ellipse at 20% 80%, rgb(13 13 12 / .7), transparent 60%); }
.hero-copy { position: relative; padding: 0 5vw 12vh; }
.hero-title { font: 400 clamp(4.5rem, 15vw, 15rem)/.82 var(--font-serif); letter-spacing: -.04em; display: flex; flex-wrap: wrap; gap: 0 .2em; }
.hero-title .ln { display: block; overflow: hidden; padding-bottom: .06em; }
.hero-title .ln > * { display: block; animation: up 1.3s cubic-bezier(.2,.8,.1,1) both .3s; }
.hero-title .ln:nth-child(2) > * { animation-delay: .45s; color: var(--color-bone); }
@keyframes up { from { translate: 0 110%; } }
.hero-sub { margin-top: 2rem; font-size: clamp(1rem, 1.4vw, 1.2rem); max-width: 44ch; color: color-mix(in oklab, var(--color-bone) 80%, transparent); border-left: 2px solid var(--color-blood); padding-left: 1rem; animation: fade 1.2s both .9s; }
.hero-copy .kicker { animation: fade 1.2s both .2s; }
@keyframes fade { from { opacity: 0; } }
.hero-cap { position: absolute; right: 5vw; bottom: 12vh; writing-mode: vertical-rl; font-size: .7rem; letter-spacing: .3em; text-transform: uppercase; color: var(--color-ash); }
.hero-cue { position: absolute; bottom: 2rem; left: 50%; translate: -50% 0; --accent: var(--color-blood); }
@media (max-width: 767px) { .hero-cap, .hero-cue { display: none; } .hero-copy { padding-bottom: 8vh; } .hero-copy .kicker { font-size: .6rem; letter-spacing: .25em; line-height: 1.8; } .hero-sub { font-size: .95rem; } }

.statement { padding: 14rem 5vw; }
.statement-text { max-width: 1100px; margin-inline: auto; font: 400 clamp(1.8rem, 3.8vw, 3.6rem)/1.15 var(--font-serif); letter-spacing: -.01em; text-wrap: pretty; }

.lin { padding: 6rem 0 10rem; }
.lin-grid { display: grid; grid-template-columns: 1fr 1.1fr; gap: 6vw; align-items: start; }
.lin-side { position: sticky; top: 15vh; }
.lin-photo { margin-top: 3rem; max-width: 380px; }
.lin-photo--archive { margin-top: 2rem; max-width: 460px; }
.lin-photo img { width: 100%; filter: grayscale(1) contrast(1.1); }
.lin-photo figcaption, .letter-doc figcaption { margin-top: .8rem; font-size: .75rem; color: var(--color-ash); letter-spacing: .05em; }
.lin-wrap { position: relative; }
.lin-list { position: relative; display: grid; gap: 22vh; padding: 10vh 0 10vh 3rem; }
.lin-list::before { content: ""; position: absolute; left: 6px; top: 0; bottom: 0; width: 1px; background: color-mix(in oklab, var(--color-bone) 18%, transparent); }
.lin-thread { position: absolute; left: 5px; top: 0; bottom: 0; width: 3px; background: var(--color-blood); transform-origin: top; z-index: 1; }
.lin-item { position: relative; }
.lin-dot { position: absolute; left: calc(-3rem - 1px); top: .4rem; width: 15px; height: 15px; border-radius: 50%; background: var(--color-night); border: 2px solid var(--color-blood); }
.lin-dates { font-size: .75rem; letter-spacing: .3em; text-transform: uppercase; color: var(--color-ash); }
.lin-name { font: 400 clamp(2.4rem, 5vw, 4.6rem)/1 var(--font-serif); margin: .4rem 0 .8rem; }
.lin-item.me .lin-name { font-style: italic; color: var(--color-blood); }
.lin-item.me .lin-dot { background: var(--color-blood); }
.lin-role { max-width: 40ch; color: color-mix(in oklab, var(--color-bone) 75%, transparent); }
@media (max-width: 860px) { .lin-grid { grid-template-columns: 1fr; } .lin-side { position: static; } .lin-list { gap: 4rem; } }

.tl { padding: 0 0 4rem; background: #070707; }
.tl-head { display: flex; flex-wrap: wrap; gap: .5rem 2rem; justify-content: space-between; align-items: end; padding: 5.5rem 5vw 2.5rem; }
.tl-count { flex: none; font: 400 1rem var(--font-serif); color: var(--color-ash); font-variant-numeric: tabular-nums; }
.tl-count b { font-size: 3rem; color: var(--color-bone); font-weight: 400; }
.tl-card { --h: min(56vh, 520px); flex: 0 0 auto; width: calc(var(--h) * var(--r)); min-width: 15rem; scroll-snap-align: start; }
@media (max-width: 767px) { .tl-card { --h: min(48vh, 420px); max-width: 86vw; } }
.tl-img { height: var(--h); overflow: hidden; background: #111; }
.tl-img img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 20%; scale: 1.08; filter: grayscale(1) contrast(1.08); transition: filter .8s; }
.tl-img--text { display: grid; place-items: center; background: var(--color-blood); }
.tl-img--text span { font: italic 400 clamp(5rem, 9vw, 8rem) var(--font-serif); color: var(--color-night); }
.tl-card:hover .tl-img img { filter: grayscale(0); }
@media (hover: none) { .tl-card.in-view .tl-img img, .vid.in-view :deep(img) { filter: grayscale(0); } }
.tl-year { display: flex; align-items: baseline; gap: 1rem; margin-top: 1.2rem; font: 400 2.6rem/1 var(--font-serif); border-top: 1px solid color-mix(in oklab, var(--color-bone) 20%, transparent); padding-top: 1rem; }
.tl-year span { font: 400 .72rem var(--font-sans); letter-spacing: .3em; text-transform: uppercase; color: var(--color-blood); }
.tl-text { margin-top: .6rem; font-size: .95rem; color: color-mix(in oklab, var(--color-bone) 75%, transparent); max-width: 40ch; }

.proof { padding: 10rem 0; }
.proof-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6vw; align-items: center; }
.proof-p { margin-top: 2rem; font-size: 1.1rem; max-width: 46ch; color: color-mix(in oklab, var(--color-bone) 80%, transparent); }
.proof-quote { margin-top: 2.5rem; font: italic 400 1.25rem/1.45 var(--font-serif); border-left: 2px solid var(--color-blood); padding-left: 1.4rem; }
.proof-quote cite { display: block; margin-top: 1rem; font: normal .72rem var(--font-sans); letter-spacing: .2em; text-transform: uppercase; color: var(--color-ash); }
.letter-doc { position: relative; rotate: 1.5deg; box-shadow: 0 40px 80px -20px rgb(0 0 0 / .8); }
.letter-doc img { width: 100%; display: block; filter: grayscale(1) contrast(1.05); }
.mark-line, .mark-sign { position: absolute; border: 3px solid var(--color-blood); border-radius: 50%; pointer-events: none; mix-blend-mode: multiply; }
.mark-line { left: 15%; top: 42.8%; width: 37%; height: 5.4%; rotate: -2deg; }
.mark-sign { left: 36%; top: 57.6%; width: 42%; height: 7.6%; rotate: -3deg; border-width: 2px; }
.letter-doc figcaption { position: absolute; bottom: -2rem; }
@media (max-width: 860px) { .proof-grid { grid-template-columns: 1fr; gap: 4rem; } }

.book { display: grid; grid-template-columns: .8fr 1fr; gap: 6vw; align-items: center; margin-top: 12rem; }
.book-page img { width: 100%; filter: grayscale(1); rotate: -2deg; }
.method { padding: 10rem 0 4rem; }
.tech { margin-top: 4rem; border-top: 1px solid color-mix(in oklab, var(--color-bone) 20%, transparent); }
.tech-row { display: grid; grid-template-columns: 4rem 1fr 1.2fr; gap: 2rem; align-items: baseline; padding: 2rem 0; border-bottom: 1px solid color-mix(in oklab, var(--color-bone) 20%, transparent); transition: background .4s; }
.tech-thumb { display: none; }
@media (hover: none) { .tech-thumb { display: block; grid-column: 2 / -1; width: 100%; max-width: 360px; aspect-ratio: 10/9; object-fit: cover; filter: grayscale(1); } }
.tech-row:hover { background: color-mix(in oklab, var(--color-blood) 8%, transparent); }
.tech-i { font-size: .8rem; color: var(--color-blood); letter-spacing: .2em; }
.tech-name { font: 400 clamp(2rem, 4vw, 3.4rem)/1 var(--font-serif); }
.tech-name span { display: block; margin-top: .5rem; font: italic 400 1rem var(--font-serif); color: var(--color-ash); }
.tech-d { color: color-mix(in oklab, var(--color-bone) 78%, transparent); max-width: 46ch; }
@media (max-width: 760px) { .tech-row { grid-template-columns: 1fr; gap: .8rem; } .tech-thumb { grid-column: 1 / -1 !important; } }
.method-quote { margin: 5rem auto 0; max-width: 900px; text-align: center; font: italic 400 clamp(1.5rem, 2.8vw, 2.4rem)/1.3 var(--font-serif); }
.method-quote cite, .interview cite { display: block; margin-top: 1.4rem; font: normal .72rem var(--font-sans); letter-spacing: .2em; text-transform: uppercase; color: var(--color-ash); }
.interview { margin-top: 10rem; }
.iv-src { color: var(--color-ash); max-width: 60ch; }
.iv-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 3rem; margin-top: 3rem; }
.iv-grid blockquote { font: 400 1.25rem/1.45 var(--font-serif); border-top: 2px solid var(--color-blood); padding-top: 1.2rem; }
.iv-last { font-style: italic; }
@media (max-width: 860px) { .iv-grid { grid-template-columns: 1fr; } }
.book-quote { font: 400 clamp(1.4rem, 2.4vw, 2rem)/1.3 var(--font-serif); }
.book-sign { margin-top: 1.4rem; font: italic 1.1rem var(--font-serif); color: var(--color-blood); }
.book-more { margin-top: 2.5rem; color: var(--color-ash); font: italic 1.1rem/1.5 var(--font-serif); }
@media (max-width: 860px) { .book { grid-template-columns: 1fr; margin-top: 7rem; } }

.today { padding-bottom: 8rem; background: var(--color-bone); color: var(--color-night); }
.today .kicker { color: var(--color-blood); }
.today-hero { position: relative; min-height: 90vh; display: flex; align-items: flex-end; overflow: hidden; color: var(--color-bone); }
.today-hero img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; filter: grayscale(1) brightness(.45); }
.today-hero-copy { position: relative; padding: 0 5vw 8vh; max-width: 760px; }
.today-hero-copy p:last-child { margin-top: 1.5rem; font-size: 1.15rem; color: color-mix(in oklab, var(--color-bone) 85%, transparent); }
.reasons { display: grid; grid-template-columns: repeat(4, 1fr); border-top: 1px solid var(--color-night); }
.reason { padding: 1.6rem 1.4rem 2rem 0; border-right: 1px solid color-mix(in oklab, var(--color-night) 18%, transparent); }
.reason:not(:first-child) { padding-left: 1.4rem; }
.reason:last-child { border-right: 0; }
.reason-clip { display: block; overflow: hidden; }
.reason-n { display: block; font: 400 4.5rem/1 var(--font-serif); color: var(--color-blood); }
.reason-t { font: italic 400 1.6rem/1.1 var(--font-serif); margin: 1rem 0 .8rem; }
.reason-d { font-size: .98rem; color: color-mix(in oklab, var(--color-night) 75%, transparent); }
@media (max-width: 1000px) { .reasons { grid-template-columns: 1fr 1fr; } .reason { padding-left: 0 !important; padding-right: 1.4rem; border-right: 0; border-bottom: 1px solid color-mix(in oklab, var(--color-night) 18%, transparent); } }
@media (max-width: 600px) { .reasons { grid-template-columns: 1fr; } }
.practical { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem; margin-top: 5rem; padding: 2rem; background: var(--color-night); color: var(--color-bone); }
.practical span { display: block; font-size: .7rem; letter-spacing: .3em; text-transform: uppercase; color: var(--color-blood); margin-bottom: .4rem; }
@media (max-width: 860px) { .practical { grid-template-columns: 1fr 1fr; } }

.vids { padding: 10rem 0; }
.vid-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-top: 3rem; }
.vid.big { grid-column: 1 / -1; }
.vid :deep(img) { filter: grayscale(1) brightness(.8); transition: filter .8s, scale .5s; }
.vid:hover :deep(img) { filter: grayscale(0) brightness(.9); }
.vid-play { position: absolute; left: 50%; top: 50%; translate: -50% -50%; width: 5rem; aspect-ratio: 1; border-radius: 50%; border: 1px solid var(--color-bone); transition: background .3s, scale .3s; }
.vid-play::after { content: ""; position: absolute; left: 54%; top: 50%; translate: -50% -50%; border-left: 16px solid var(--color-bone); border-block: 10px solid transparent; }
.vid:hover .vid-play { background: var(--color-blood); border-color: var(--color-blood); scale: 1.08; }
.vid figcaption { margin-top: .9rem; font-size: .9rem; color: var(--color-ash); }
@media (max-width: 767px) { .vid-grid { grid-template-columns: 1fr; } }

.contact { padding: 10rem 0; border-top: 1px solid color-mix(in oklab, var(--color-bone) 12%, transparent); }
.contact-grid { display: grid; grid-template-columns: 1fr 1.3fr; gap: 5rem; }
.contact-lede { margin-top: 1.5rem; max-width: 36ch; color: var(--color-ash); }
.direct { margin-top: 2.5rem; display: grid; gap: .9rem; }
.direct li { display: flex; gap: 1rem; align-items: baseline; }
.direct span { width: 4.5rem; font-size: .68rem; letter-spacing: .3em; text-transform: uppercase; color: var(--color-blood); }
.direct a { font: 400 1.25rem var(--font-serif); transition: color .2s; }
.direct a:hover { color: var(--color-blood); }
.today-cap { padding: 1rem 5vw 0; font-size: .75rem; color: color-mix(in oklab, var(--color-night) 60%, transparent); }
.park { display: grid; grid-template-columns: auto 1fr; gap: 3rem; align-items: center; margin-top: 5rem; padding: 2.5rem 0; border-block: 1px solid var(--color-night); }
.park-year { font: italic 400 clamp(4rem, 10vw, 9rem)/.8 var(--font-serif); color: var(--color-blood); }
.park-t { font: 400 clamp(1.8rem, 3.2vw, 2.8rem)/1.05 var(--font-serif); }
.park-t em { font-style: italic; }
.park-d { margin-top: 1rem; max-width: 60ch; color: color-mix(in oklab, var(--color-night) 75%, transparent); }
@media (max-width: 760px) { .park { grid-template-columns: 1fr; gap: 1rem; } }
@media (max-width: 860px) { .contact-grid { grid-template-columns: 1fr; gap: 2.5rem; } }

.foot { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 1rem; padding: 2rem 5vw; font-size: .72rem; letter-spacing: .2em; text-transform: uppercase; color: var(--color-ash); border-top: 1px solid color-mix(in oklab, var(--color-bone) 12%, transparent); }
.foot a:hover { color: var(--color-blood); }
</style>
