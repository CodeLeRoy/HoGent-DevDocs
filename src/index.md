---
layout: home

hero:
  name: "HoGent Development Documents"
  text: "Graduaat Programmeren"
  tagline: "Eén centrale kennisbank voor begrippen, cross-course conventies, eerste hulp bij errors en semester starter-kits."
  actions:
    - theme: brand
      text: Begrippenlijst (A-Z)
      link: /content/begrippen/
    - theme: alt
      text: Cross-Course Regels
      link: /content/cross-course/
    - theme: alt
      text: Eerste Hulp bij Errors
      link: /content/errors/
    - theme: alt
      text: Starter-Kits
      link: /content/starter-kits/

features:
  - title: Begrippen (A-Z)
    details: Elk technisch begrip uitgelegd in mensentaal, inclusief codevoorbeelden en hoe het terugkomt in andere vakken.
    link: /content/begrippen/
    linkText: Bekijk alle begrippen
  - title: Cross-Course & Rosetta Stone
    details: Eén centrale waarheid voor naamgeving (C#, SQL, TypeScript), ERD vs. UML en end-to-end architectuur.
    link: /content/cross-course/
    linkText: Open de Rosetta Stone
  - title: Errors Eerste Hulp
    details: Snelle diagnoses, oorzaken en kant-en-klare oplossingen voor compiler-, runtime- en databankfouten.
    link: /content/errors/
    linkText: Zoek een foutmelding
  - title: Semester Starter-Kits
    details: Kant-en-klare projectstructuren, .gitignore-templates, Docker Compose-basis en checklists voor SEM1 t.e.m. SEM3.
    link: /content/starter-kits/
    linkText: Start een nieuw project
---

<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { data as begrippen } from './content/begrippen/begrippen.data'
import { data as errors } from './content/errors/errors.data'
import type { SemesterCode } from './.vitepress/theme/catalogLoader'

interface SemesterCard {
  code: SemesterCode
  label: string
  coursesText: string
  accentClass: string
  isUpcoming?: boolean
}

const SEMESTER_CARDS: readonly SemesterCard[] = [
  {
    code: 'SEM1',
    label: 'Semester 1',
    coursesText: 'PRGB, DW1, DB, SO1, WEB1',
    accentClass: 'home-sem-1'
  },
  {
    code: 'SEM2',
    label: 'Semester 2',
    coursesText: 'PRG1, DW2, SO2, WEB2',
    accentClass: 'home-sem-2'
  },
  {
    code: 'SEM3',
    label: 'Semester 3',
    coursesText: 'PRG2, WEB3, CLOUD',
    accentClass: 'home-sem-3'
  },
  {
    code: 'SEM4',
    label: 'Semester 4',
    coursesText: 'Binnenkort beschikbaar',
    accentClass: 'home-sem-4',
    isUpcoming: true
  }
]

const totalBegrippen = computed<number>(() => {
  return begrippen.length
})

const totalErrors = computed<number>(() => {
  return errors.length
})

const totalCourses = computed<number>(() => {
  const uniqueCourses = new Set<string>()

  for (const item of begrippen) {
    uniqueCourses.add(item.vak)
  }

  for (const item of errors) {
    uniqueCourses.add(item.vak)
  }

  return uniqueCourses.size
})

const semesterStats = computed<Record<SemesterCode, { begrippen: number; errors: number }>>(() => {
  const stats: Record<SemesterCode, { begrippen: number; errors: number }> = {
    SEM1: { begrippen: 0, errors: 0 },
    SEM2: { begrippen: 0, errors: 0 },
    SEM3: { begrippen: 0, errors: 0 },
    SEM4: { begrippen: 0, errors: 0 }
  }

  for (const item of begrippen) {
    stats[item.semester].begrippen++
  }

  for (const item of errors) {
    stats[item.semester].errors++
  }

  return stats
})
</script>

<section class="home-overview" aria-label="Kennisbank overzicht en semester-snelstart">
  <div class="home-stats-grid" aria-label="Live kennisbank statistieken">
    <a :href="withBase('/content/begrippen/')" class="home-stat-card">
      <span class="home-stat-value">{{ totalBegrippen }}</span>
      <span class="home-stat-label">Begrippen (A-Z)</span>
    </a>
    <a :href="withBase('/content/errors/')" class="home-stat-card">
      <span class="home-stat-value">{{ totalErrors }}</span>
      <span class="home-stat-label">Gedocumenteerde errors</span>
    </a>
    <a :href="withBase('/content/cross-course/')" class="home-stat-card">
      <span class="home-stat-value">{{ totalCourses }} vakken</span>
      <span class="home-stat-label">AJ1 &amp; AJ2 opleidingsonderdelen</span>
    </a>
  </div>

  <div class="home-section-header">
    <h2>Snel naar jouw semester</h2>
    <p>Spring direct naar de gefilterde begrippenlijst voor jouw opleidingsonderdelen.</p>
  </div>

  <div class="home-semester-grid">
    <a
      v-for="semester in SEMESTER_CARDS"
      :key="semester.code"
      :href="withBase(`/content/begrippen/?semester=${semester.code}`)"
      class="home-semester-card"
      :class="[semester.accentClass, { 'is-upcoming': semester.isUpcoming }]"
    >
      <div class="home-semester-top">
        <span class="home-semester-badge">{{ semester.code }}</span>
        <span v-if="!semester.isUpcoming" class="home-semester-count">
          {{ semesterStats[semester.code].begrippen }} begrippen · {{ semesterStats[semester.code].errors }} errors
        </span>
        <span v-else class="home-semester-count">In voorbereiding</span>
      </div>
      <h3 class="home-semester-title">{{ semester.label }}</h3>
      <p class="home-semester-courses">{{ semester.coursesText }}</p>
    </a>
  </div>

  <aside class="home-contribute-callout" aria-label="Zoektip en bijdragen">
    <div class="home-contribute-copy">
      <p class="home-contribute-tip">
        <strong>Snel zoeken:</strong> Druk op elke pagina op <kbd>Ctrl</kbd> + <kbd>K</kbd> (of <kbd>⌘</kbd> + <kbd>K</kbd>) om direct in alle begrippen, errors en gidsen te zoeken.
      </p>
      <p class="home-contribute-sub">
        Mis je een begrip of liep je vast op een foutmelding? Help medestudenten via Docs-as-Code op GitHub.
      </p>
    </div>
    <a
      href="https://github.com/CodeLeRoy/HoGent-DevDocs/issues/new/choose"
      target="_blank"
      rel="noopener noreferrer"
      class="home-contribute-btn"
    >
      Nieuw begrip of error insturen →
    </a>
  </aside>
</section>

<style scoped>
.home-overview {
  box-sizing: border-box;
  max-width: 1152px;
  margin: 2.5rem auto 0;
  padding: 0 1.5rem 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}

.home-overview *,
.home-overview *::before,
.home-overview *::after {
  box-sizing: border-box;
}

.home-stats-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}

.home-stat-card {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 1.15rem 1.35rem;
  background-color: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  border-radius: 0.75rem;
  text-decoration: none;
  transition: border-color 0.18s ease, transform 0.18s ease;
}

.home-stat-card:hover {
  border-color: var(--hogent-magenta);
  transform: translateY(-2px);
}

.home-stat-value {
  font-size: 1.75rem;
  font-weight: 900;
  line-height: 1.15;
  letter-spacing: -0.02em;
  color: var(--vp-c-text-1);
}

.home-stat-label {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--vp-c-text-2);
}

.home-section-header {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.home-section-header h2 {
  margin: 0;
  border: none;
  padding: 0;
  font-size: 1.35rem;
  font-weight: 800;
  color: var(--vp-c-text-1);
}

.home-section-header p {
  margin: 0;
  font-size: 0.925rem;
  color: var(--vp-c-text-2);
}

.home-semester-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1rem;
}

.home-semester-card {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  padding: 1.15rem 1.2rem;
  background-color: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  border-top: 3px solid var(--vp-c-border);
  border-radius: 0.75rem;
  text-decoration: none;
  transition: border-color 0.18s ease, transform 0.18s ease;
}

.home-semester-card:hover {
  transform: translateY(-2px);
}

.home-sem-1 {
  border-top-color: var(--hogent-blue);
}

.home-sem-1:hover {
  border-color: var(--hogent-blue);
}

.home-sem-2 {
  border-top-color: var(--hogent-teal);
}

.home-sem-2:hover {
  border-color: var(--hogent-teal);
}

.home-sem-3 {
  border-top-color: var(--hogent-magenta);
}

.home-sem-3:hover {
  border-color: var(--hogent-magenta);
}

.home-sem-4 {
  border-top-color: var(--hogent-amber);
}

.home-sem-4:hover {
  border-color: var(--hogent-amber);
}

.home-semester-card.is-upcoming {
  opacity: 0.78;
}

.home-semester-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.35rem;
}

.home-semester-badge {
  display: inline-block;
  padding: 0.12rem 0.45rem;
  font-family: var(--vp-font-family-mono);
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
  background-color: var(--vp-c-bg);
  border: 1px solid var(--vp-c-border);
  border-radius: 0.35rem;
}

.home-semester-count {
  font-size: 0.75rem;
  color: var(--vp-c-text-2);
}

.home-semester-title {
  margin: 0.15rem 0 0;
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.home-semester-courses {
  margin: 0;
  font-family: var(--vp-font-family-mono);
  font-size: 0.78rem;
  line-height: 1.45;
  color: var(--vp-c-text-2);
}

.home-contribute-callout {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem 1.5rem;
  padding: 1.25rem 1.4rem;
  background-color: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  border-left: 4px solid var(--hogent-ink);
  border-radius: 0.75rem;
}

.home-contribute-copy {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  flex: 1 1 20rem;
}

.home-contribute-tip,
.home-contribute-sub {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.5;
  color: var(--vp-c-text-1);
}

.home-contribute-sub {
  color: var(--vp-c-text-2);
}

.home-contribute-tip kbd {
  display: inline-block;
  padding: 0.08rem 0.38rem;
  font-family: var(--vp-font-family-mono);
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
  background-color: var(--vp-c-bg);
  border: 1px solid var(--vp-c-border);
  border-radius: 0.3rem;
}

.home-contribute-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.62rem 1.15rem;
  font-size: 0.88rem;
  font-weight: 700;
  color: var(--hogent-paper);
  background-color: var(--hogent-ink);
  border: 1px solid var(--hogent-ink);
  border-radius: 999px;
  text-decoration: none;
  white-space: nowrap;
  transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;
}

.home-contribute-btn:hover {
  background-color: var(--hogent-magenta);
  border-color: var(--hogent-magenta);
  color: #ffffff;
}

@media (max-width: 960px) {
  .home-semester-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .home-overview {
    padding: 0 1rem 1.5rem;
  }

  .home-stats-grid,
  .home-semester-grid {
    grid-template-columns: 1fr;
  }
}
</style>


<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { data as begrippen } from './content/begrippen/begrippen.data'
import { data as errors } from './content/errors/errors.data'
import type { SemesterCode } from './.vitepress/theme/catalogLoader'

interface SemesterCard {
  code: SemesterCode
  label: string
  coursesText: string
  accentClass: string
  isUpcoming?: boolean
}

const SEMESTER_CARDS: readonly SemesterCard[] = [
  {
    code: 'SEM1',
    label: 'Semester 1',
    coursesText: 'PRGB, DW1, DB, SO1, WEB1',
    accentClass: 'home-sem-1'
  },
  {
    code: 'SEM2',
    label: 'Semester 2',
    coursesText: 'PRG1, DW2, SO2, WEB2',
    accentClass: 'home-sem-2'
  },
  {
    code: 'SEM3',
    label: 'Semester 3',
    coursesText: 'PRG2, WEB3, CLOUD',
    accentClass: 'home-sem-3'
  },
  {
    code: 'SEM4',
    label: 'Semester 4',
    coursesText: 'Binnenkort beschikbaar',
    accentClass: 'home-sem-4',
    isUpcoming: true
  }
]

const totalBegrippen = computed<number>(() => {
  return begrippen.length
})

const totalErrors = computed<number>(() => {
  return errors.length
})

const totalCourses = computed<number>(() => {
  const uniqueCourses = new Set<string>()

  for (const item of begrippen) {
    uniqueCourses.add(item.vak)
  }

  for (const item of errors) {
    uniqueCourses.add(item.vak)
  }

  return uniqueCourses.size
})

const semesterStats = computed<Record<SemesterCode, { begrippen: number; errors: number }>>(() => {
  const stats: Record<SemesterCode, { begrippen: number; errors: number }> = {
    SEM1: { begrippen: 0, errors: 0 },
    SEM2: { begrippen: 0, errors: 0 },
    SEM3: { begrippen: 0, errors: 0 },
    SEM4: { begrippen: 0, errors: 0 }
  }

  for (const item of begrippen) {
    stats[item.semester].begrippen++
  }

  for (const item of errors) {
    stats[item.semester].errors++
  }

  return stats
})
</script>

<section class="home-overview" aria-label="Kennisbank overzicht en semester-snelstart">
  <div class="home-stats-grid" aria-label="Live kennisbank statistieken">
    <a :href="withBase('/content/begrippen/')" class="home-stat-card">
      <span class="home-stat-value">{{ totalBegrippen }}</span>
      <span class="home-stat-label">Begrippen (A-Z)</span>
    </a>
    <a :href="withBase('/content/errors/')" class="home-stat-card">
      <span class="home-stat-value">{{ totalErrors }}</span>
      <span class="home-stat-label">Gedocumenteerde errors</span>
    </a>
    <a :href="withBase('/content/cross-course/')" class="home-stat-card">
      <span class="home-stat-value">{{ totalCourses }} vakken</span>
      <span class="home-stat-label">AJ1 &amp; AJ2 opleidingsonderdelen</span>
    </a>
  </div>

  <div class="home-section-header">
    <h2>Snel naar jouw semester</h2>
    <p>Spring direct naar de gefilterde begrippenlijst voor jouw opleidingsonderdelen.</p>
  </div>

  <div class="home-semester-grid">
    <a
      v-for="semester in SEMESTER_CARDS"
      :key="semester.code"
      :href="withBase(`/content/begrippen/?semester=${semester.code}`)"
      class="home-semester-card"
      :class="[semester.accentClass, { 'is-upcoming': semester.isUpcoming }]"
    >
      <div class="home-semester-top">
        <span class="home-semester-badge">{{ semester.code }}</span>
        <span v-if="!semester.isUpcoming" class="home-semester-count">
          {{ semesterStats[semester.code].begrippen }} begrippen · {{ semesterStats[semester.code].errors }} errors
        </span>
        <span v-else class="home-semester-count">In voorbereiding</span>
      </div>
      <h3 class="home-semester-title">{{ semester.label }}</h3>
      <p class="home-semester-courses">{{ semester.coursesText }}</p>
    </a>
  </div>

  <aside class="home-contribute-callout" aria-label="Zoektip en bijdragen">
    <div class="home-contribute-copy">
      <p class="home-contribute-tip">
        <strong>Snel zoeken:</strong> Druk op elke pagina op <kbd>Ctrl</kbd> + <kbd>K</kbd> (of <kbd>⌘</kbd> + <kbd>K</kbd>) om direct in alle begrippen, errors en gidsen te zoeken.
      </p>
      <p class="home-contribute-sub">
        Mis je een begrip of liep je vast op een foutmelding? Help medestudenten via Docs-as-Code op GitHub.
      </p>
    </div>
    <a
      href="https://github.com/CodeLeRoy/HoGent-DevDocs/issues/new/choose"
      target="_blank"
      rel="noopener noreferrer"
      class="home-contribute-btn"
    >
      Nieuw begrip of error insturen →
    </a>
  </aside>
</section>

<style scoped>
.home-overview {
  box-sizing: border-box;
  max-width: 1152px;
  margin: 2.5rem auto 0;
  padding: 0 1.5rem 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}

.home-overview *,
.home-overview *::before,
.home-overview *::after {
  box-sizing: border-box;
}

.home-stats-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}

.home-stat-card {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 1.15rem 1.35rem;
  background-color: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  border-radius: 0.75rem;
  text-decoration: none;
  transition: border-color 0.18s ease, transform 0.18s ease;
}

.home-stat-card:hover {
  border-color: var(--hogent-magenta);
  transform: translateY(-2px);
}

.home-stat-value {
  font-size: 1.75rem;
  font-weight: 900;
  line-height: 1.15;
  letter-spacing: -0.02em;
  color: var(--vp-c-text-1);
}

.home-stat-label {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--vp-c-text-2);
}

.home-section-header {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.home-section-header h2 {
  margin: 0;
  border: none;
  padding: 0;
  font-size: 1.35rem;
  font-weight: 800;
  color: var(--vp-c-text-1);
}

.home-section-header p {
  margin: 0;
  font-size: 0.925rem;
  color: var(--vp-c-text-2);
}

.home-semester-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1rem;
}

.home-semester-card {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  padding: 1.15rem 1.2rem;
  background-color: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  border-top: 3px solid var(--vp-c-border);
  border-radius: 0.75rem;
  text-decoration: none;
  transition: border-color 0.18s ease, transform 0.18s ease;
}

.home-semester-card:hover {
  transform: translateY(-2px);
}

.home-sem-1 {
  border-top-color: var(--hogent-blue);
}

.home-sem-1:hover {
  border-color: var(--hogent-blue);
}

.home-sem-2 {
  border-top-color: var(--hogent-teal);
}

.home-sem-2:hover {
  border-color: var(--hogent-teal);
}

.home-sem-3 {
  border-top-color: var(--hogent-magenta);
}

.home-sem-3:hover {
  border-color: var(--hogent-magenta);
}

.home-sem-4 {
  border-top-color: var(--hogent-amber);
}

.home-sem-4:hover {
  border-color: var(--hogent-amber);
}

.home-semester-card.is-upcoming {
  opacity: 0.78;
}

.home-semester-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.35rem;
}

.home-semester-badge {
  display: inline-block;
  padding: 0.12rem 0.45rem;
  font-family: var(--vp-font-family-mono);
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
  background-color: var(--vp-c-bg);
  border: 1px solid var(--vp-c-border);
  border-radius: 0.35rem;
}

.home-semester-count {
  font-size: 0.75rem;
  color: var(--vp-c-text-2);
}

.home-semester-title {
  margin: 0.15rem 0 0;
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.home-semester-courses {
  margin: 0;
  font-family: var(--vp-font-family-mono);
  font-size: 0.78rem;
  line-height: 1.45;
  color: var(--vp-c-text-2);
}

.home-contribute-callout {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem 1.5rem;
  padding: 1.25rem 1.4rem;
  background-color: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  border-left: 4px solid var(--hogent-ink);
  border-radius: 0.75rem;
}

.home-contribute-copy {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  flex: 1 1 20rem;
}

.home-contribute-tip,
.home-contribute-sub {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.5;
  color: var(--vp-c-text-1);
}

.home-contribute-sub {
  color: var(--vp-c-text-2);
}

.home-contribute-tip kbd {
  display: inline-block;
  padding: 0.08rem 0.38rem;
  font-family: var(--vp-font-family-mono);
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
  background-color: var(--vp-c-bg);
  border: 1px solid var(--vp-c-border);
  border-radius: 0.3rem;
}

.home-contribute-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.62rem 1.15rem;
  font-size: 0.88rem;
  font-weight: 700;
  color: var(--hogent-paper);
  background-color: var(--hogent-ink);
  border: 1px solid var(--hogent-ink);
  border-radius: 999px;
  text-decoration: none;
  white-space: nowrap;
  transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;
}

.home-contribute-btn:hover {
  background-color: var(--hogent-magenta);
  border-color: var(--hogent-magenta);
  color: #ffffff;
}

@media (max-width: 960px) {
  .home-semester-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .home-overview {
    padding: 0 1rem 1.5rem;
  }

  .home-stats-grid,
  .home-semester-grid {
    grid-template-columns: 1fr;
  }
}
</style>