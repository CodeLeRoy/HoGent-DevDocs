<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, useId, watch } from 'vue'
import { useRoute, useRouter, withBase } from 'vitepress'
import type { ContentItem, SemesterCode } from '../catalogLoader'

interface CatalogTableProps {
  items: ContentItem[]
  categoryLabel?: string
  showAlphabetBar?: boolean
}

interface SemesterOption {
  code: SemesterCode
  label: string
}

interface CourseCountOption {
  code: string
  count: number
}

const props = withDefaults(defineProps<CatalogTableProps>(), {
  categoryLabel: 'items',
  showAlphabetBar: true
})

const searchInputId = useId()

const SEMESTER_OPTIONS: readonly SemesterOption[] = [
  { code: 'SEM1', label: 'Semester 1' },
  { code: 'SEM2', label: 'Semester 2' },
  { code: 'SEM3', label: 'Semester 3' },
  { code: 'SEM4', label: 'Semester 4' }
]

const SEMESTER_LABEL_MAP: Readonly<Record<SemesterCode, string>> = {
  SEM1: 'Semester 1',
  SEM2: 'Semester 2',
  SEM3: 'Semester 3',
  SEM4: 'Semester 4'
}

const PREFERRED_COURSE_ORDER: readonly string[] = [
  'PRGB',
  'DW1',
  'DB',
  'SO1',
  'WEB1',
  'PRG1',
  'PG1',
  'DW2',
  'SO2',
  'WEB2',
  'PRG2',
  'PG2',
  'WEB3',
  'CLOUD',
  'PROJECT',
  'ALGEMEEN'
]

const ALPHABET_LETTERS: readonly string[] = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')

const selectedSemester = ref<SemesterCode | 'ALL'>('ALL')
const selectedCourse = ref<string | 'ALL'>('ALL')
const selectedLetter = ref<string | 'ALL'>('ALL')
const searchQuery = ref<string>('')

const route = useRoute()
const router = useRouter()

const VALID_SEMESTER_CODES = new Set<SemesterCode>(['SEM1', 'SEM2', 'SEM3', 'SEM4'])

const applyQueryParametersFromUrl = (targetUrl?: string): void => {
  if (typeof window === 'undefined') {
    return
  }

  const searchString =
    targetUrl !== undefined
      ? new URL(targetUrl, window.location.origin).search
      : window.location.search

  const params = new URLSearchParams(searchString)
  const semesterParam = params.get('semester')?.trim().toUpperCase()
  const courseParam = params.get('vak')?.trim()

  if (semesterParam === undefined && courseParam === undefined) {
    selectedSemester.value = 'ALL'
    selectedCourse.value = 'ALL'
    selectedLetter.value = 'ALL'
    return
  }

  if (
    semesterParam !== undefined &&
    VALID_SEMESTER_CODES.has(semesterParam as SemesterCode)
  ) {
    selectedSemester.value = semesterParam as SemesterCode
  } else {
    selectedSemester.value = 'ALL'
  }

  if (courseParam !== undefined && courseParam !== '') {
    const normalizedCourse = courseParam.toUpperCase()
    const hasExactCourse = props.items.some((item) => {
      return item.vak === normalizedCourse
    })

    if (hasExactCourse) {
      selectedCourse.value = normalizedCourse
      searchQuery.value = ''
    } else {
      selectedCourse.value = 'ALL'
      searchQuery.value = courseParam
    }
  } else {
    selectedCourse.value = 'ALL'
  }

  selectedLetter.value = 'ALL'
}

const handlePopState = (): void => {
  applyQueryParametersFromUrl()
}

let previousAfterRouteChange: ((to: string) => unknown) | undefined

onMounted(() => {
  applyQueryParametersFromUrl()
  window.addEventListener('popstate', handlePopState)

  previousAfterRouteChange = router.onAfterRouteChange
  router.onAfterRouteChange = (to: string) => {
    if (previousAfterRouteChange !== undefined) {
      previousAfterRouteChange(to)
    }
    applyQueryParametersFromUrl(to)
  }
})

onUnmounted(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('popstate', handlePopState)
  }

  router.onAfterRouteChange = previousAfterRouteChange
})

watch(
  () => {
    return route.path
  },
  () => {
    applyQueryParametersFromUrl()
  }
)

const getInitialLetter = (title: string): string => {
  const normalized = title
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/^[^a-zA-Z]+/, '')

  const firstChar = normalized.charAt(0).toUpperCase()
  return /^[A-Z]$/.test(firstChar) ? firstChar : '#'
}

const formatSemesterLabel = (code: SemesterCode): string => {
  return SEMESTER_LABEL_MAP[code] ?? code
}

const itemColumnHeader = computed<string>(() => {
  const normalized = props.categoryLabel.trim().toLowerCase()

  if (normalized === 'begrippen') {
    return 'Begrip'
  }

  if (normalized === 'errors') {
    return 'Error'
  }

  if (normalized === 'cheat sheets') {
    return 'Cheat Sheet'
  }

  if (normalized === 'werkwijzers') {
    return 'Werkwijzer'
  }

  return 'Titel'
})

const semesterCounts = computed<Record<SemesterCode, number>>(() => {
  const counts: Record<SemesterCode, number> = {
    SEM1: 0,
    SEM2: 0,
    SEM3: 0,
    SEM4: 0
  }

  for (const item of props.items) {
    counts[item.semester] = (counts[item.semester] ?? 0) + 1
  }

  return counts
})

const itemsInSelectedSemester = computed<ContentItem[]>(() => {
  if (selectedSemester.value === 'ALL') {
    return props.items
  }

  return props.items.filter((item) => {
    return item.semester === selectedSemester.value
  })
})

const courseOptions = computed<CourseCountOption[]>(() => {
  const countMap = new Map<string, number>()

  for (const item of itemsInSelectedSemester.value) {
    countMap.set(item.vak, (countMap.get(item.vak) ?? 0) + 1)
  }

  const options: CourseCountOption[] = []

  for (const [code, count] of countMap.entries()) {
    options.push({ code, count })
  }

  options.sort((a, b) => {
    const indexA = PREFERRED_COURSE_ORDER.indexOf(a.code)
    const indexB = PREFERRED_COURSE_ORDER.indexOf(b.code)

    if (indexA !== -1 && indexB !== -1) {
      return indexA - indexB
    }

    if (indexA !== -1) {
      return -1
    }

    if (indexB !== -1) {
      return 1
    }

    return a.code.localeCompare(b.code, 'nl')
  })

  return options
})

const itemsMatchingBaseFilters = computed<ContentItem[]>(() => {
  const normalizedQuery = searchQuery.value.trim().toLowerCase()

  return itemsInSelectedSemester.value.filter((item) => {
    if (selectedCourse.value !== 'ALL' && item.vak !== selectedCourse.value) {
      return false
    }

    if (normalizedQuery === '') {
      return true
    }

    const haystackParts = [
      item.titel,
      item.vak,
      item.semester,
      formatSemesterLabel(item.semester),
      item.samenvatting ?? '',
      item.foutcode ?? '',
      ...(item.tags ?? [])
    ]

    return haystackParts.join(' ').toLowerCase().includes(normalizedQuery)
  })
})

const letterCounts = computed<Record<string, number>>(() => {
  const counts: Record<string, number> = {}

  for (const item of itemsMatchingBaseFilters.value) {
    const letter = getInitialLetter(item.titel)
    counts[letter] = (counts[letter] ?? 0) + 1
  }

  return counts
})

const filteredItems = computed<ContentItem[]>(() => {
  if (selectedLetter.value === 'ALL') {
    return itemsMatchingBaseFilters.value
  }

  return itemsMatchingBaseFilters.value.filter((item) => {
    return getInitialLetter(item.titel) === selectedLetter.value
  })
})

const hasActiveFilters = computed<boolean>(() => {
  return (
    selectedSemester.value !== 'ALL' ||
    selectedCourse.value !== 'ALL' ||
    selectedLetter.value !== 'ALL' ||
    searchQuery.value.trim() !== ''
  )
})

const selectSemester = (semester: SemesterCode | 'ALL'): void => {
  if (selectedSemester.value === semester && semester !== 'ALL') {
    selectedSemester.value = 'ALL'
  } else {
    selectedSemester.value = semester
  }

  if (selectedCourse.value !== 'ALL') {
    const courseStillVisible = itemsInSelectedSemester.value.some((item) => {
      return item.vak === selectedCourse.value
    })

    if (!courseStillVisible) {
      selectedCourse.value = 'ALL'
    }
  }
}

const toggleCourse = (courseCode: string | 'ALL'): void => {
  if (courseCode === 'ALL' || selectedCourse.value === courseCode) {
    selectedCourse.value = 'ALL'
    return
  }

  selectedCourse.value = courseCode
}

const toggleLetter = (letter: string | 'ALL'): void => {
  if (letter === 'ALL' || selectedLetter.value === letter) {
    selectedLetter.value = 'ALL'
    return
  }

  selectedLetter.value = letter
}

const clearSearch = (): void => {
  searchQuery.value = ''
}

const resetAllFilters = (): void => {
  selectedSemester.value = 'ALL'
  selectedCourse.value = 'ALL'
  selectedLetter.value = 'ALL'
  searchQuery.value = ''
}
</script>

<template>
  <section class="catalog-container" aria-label="Interactief overzicht">
    <div class="catalog-stats-bar">
      <div class="catalog-stats-summary">
        <span class="catalog-total-badge">
          Totaal: <strong>{{ props.items.length }}</strong> {{ props.categoryLabel }}
        </span>
        <span v-if="hasActiveFilters" class="catalog-filtered-count">
          Getoond: <strong>{{ filteredItems.length }}</strong> van {{ props.items.length }}
        </span>
      </div>

      <button
        v-if="hasActiveFilters"
        type="button"
        class="catalog-reset-link"
        @click="resetAllFilters"
      >
        Filters wissen
      </button>
    </div>

    <div class="catalog-controls">
      <div class="catalog-search-wrapper">
        <label :for="searchInputId" class="sr-only">
          Filter op titel, vak of trefwoord
        </label>
        <input
          :id="searchInputId"
          v-model="searchQuery"
          type="search"
          class="catalog-search-input"
          placeholder="Filter op titel, vak of trefwoord..."
          autocomplete="off"
        />
        <button
          v-if="searchQuery !== ''"
          type="button"
          class="catalog-search-clear"
          aria-label="Zoekopdracht wissen"
          @click="clearSearch"
        >
          ×
        </button>
      </div>

      <div class="catalog-filter-group" role="group" aria-label="Filter op semester">
        <span class="catalog-filter-label">Semester</span>
        <div class="catalog-pill-list">
          <button
            type="button"
            class="catalog-pill"
            :class="{ 'is-active': selectedSemester === 'ALL' }"
            :aria-pressed="selectedSemester === 'ALL'"
            @click="selectSemester('ALL')"
          >
            Alle ({{ props.items.length }})
          </button>
          <button
            v-for="semester in SEMESTER_OPTIONS"
            :key="semester.code"
            type="button"
            class="catalog-pill"
            :class="{ 'is-active': selectedSemester === semester.code }"
            :aria-pressed="selectedSemester === semester.code"
            @click="selectSemester(semester.code)"
          >
            {{ semester.label }} ({{ semesterCounts[semester.code] }})
          </button>
        </div>
      </div>

      <div
        v-if="courseOptions.length > 0"
        class="catalog-filter-group"
        role="group"
        aria-label="Filter op opleidingsonderdeel"
      >
        <span class="catalog-filter-label">Vak</span>
        <div class="catalog-pill-list">
          <button
            type="button"
            class="catalog-course-badge"
            :class="{ 'is-active': selectedCourse === 'ALL' }"
            :aria-pressed="selectedCourse === 'ALL'"
            @click="toggleCourse('ALL')"
          >
            Alle vakken
          </button>
          <button
            v-for="course in courseOptions"
            :key="course.code"
            type="button"
            class="catalog-course-badge"
            :class="{ 'is-active': selectedCourse === course.code }"
            :aria-pressed="selectedCourse === course.code"
            @click="toggleCourse(course.code)"
          >
            {{ course.code }} <span class="catalog-badge-count">({{ course.count }})</span>
          </button>
        </div>
      </div>

      <div
        v-if="props.showAlphabetBar"
        class="catalog-filter-group"
        role="group"
        aria-label="Filter op beginletter"
      >
        <span class="catalog-filter-label">A-Z</span>
        <div class="catalog-alphabet-bar">
          <button
            type="button"
            class="catalog-letter-btn catalog-letter-all"
            :class="{ 'is-active': selectedLetter === 'ALL' }"
            :aria-pressed="selectedLetter === 'ALL'"
            @click="toggleLetter('ALL')"
          >
            Alle
          </button>
          <button
            v-for="letter in ALPHABET_LETTERS"
            :key="letter"
            type="button"
            class="catalog-letter-btn"
            :class="{ 'is-active': selectedLetter === letter }"
            :disabled="(letterCounts[letter] ?? 0) === 0"
            :aria-pressed="selectedLetter === letter"
            @click="toggleLetter(letter)"
          >
            {{ letter }}
          </button>
        </div>
      </div>
    </div>

    <div v-if="filteredItems.length > 0" class="catalog-table-wrapper">
      <table class="catalog-table">
        <thead>
          <tr>
            <th scope="col" class="col-title">{{ itemColumnHeader }}</th>
            <th scope="col" class="col-course">Vak</th>
            <th scope="col" class="col-semester">Semester</th>
            <th scope="col" class="col-summary">Omschrijving</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in filteredItems" :key="item.url">
            <td class="col-title">
              <a :href="withBase(item.url)" class="catalog-item-link">
                {{ item.titel }}
              </a>
              <div v-if="item.foutcode" class="catalog-item-code">
                {{ item.foutcode }}
              </div>
            </td>
            <td class="col-course">
              <button
                type="button"
                class="catalog-table-badge"
                :title="`Filter op ${item.vak}`"
                @click="toggleCourse(item.vak)"
              >
                {{ item.vak }}
              </button>
            </td>
            <td class="col-semester">
              <span class="catalog-semester-text">
                {{ formatSemesterLabel(item.semester) }}
              </span>
            </td>
            <td class="col-summary">
              <span v-if="item.samenvatting" class="catalog-summary-text">
                {{ item.samenvatting }}
              </span>
              <span v-else class="catalog-summary-empty">—</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-else class="catalog-empty-state" role="status">
      <p class="catalog-empty-title">
        Geen {{ props.categoryLabel }} gevonden voor deze filtercombinatie.
      </p>
      <p class="catalog-empty-hint">
        Pas je zoekterm aan of wis de actieve semester-, vak- en letterfilters.
      </p>
      <button type="button" class="catalog-reset-btn" @click="resetAllFilters">
        Alle filters resetten
      </button>
    </div>
  </section>
</template>

<style scoped>
.catalog-container {
  box-sizing: border-box;
  margin-top: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.catalog-container *,
.catalog-container *::before,
.catalog-container *::after {
  box-sizing: border-box;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.catalog-stats-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  background-color: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  border-radius: 0.625rem;
}

.catalog-stats-summary {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.925rem;
  color: var(--vp-c-text-1);
}

.catalog-filtered-count {
  color: var(--vp-c-text-2);
  padding-left: 0.75rem;
  border-left: 1px solid var(--vp-c-divider);
}

.catalog-reset-link {
  background: transparent;
  border: none;
  padding: 0.25rem 0.5rem;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  cursor: pointer;
  border-radius: 0.375rem;
}

.catalog-reset-link:hover {
  text-decoration: underline;
}

.catalog-controls {
  display: flex;
  flex-direction: column;
  gap: 0.875rem;
  padding: 1rem;
  background-color: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  border-radius: 0.625rem;
}

.catalog-search-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.catalog-search-input {
  width: 100%;
  padding: 0.625rem 2.25rem 0.625rem 0.875rem;
  font-size: 0.95rem;
  color: var(--vp-c-text-1);
  background-color: var(--vp-c-bg);
  border: 1px solid var(--vp-c-border);
  border-radius: 0.5rem;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.catalog-search-input::placeholder {
  color: var(--vp-c-text-3);
}

.catalog-search-input:focus {
  outline: none;
  border-color: var(--vp-c-brand-1);
  box-shadow: 0 0 0 2px var(--vp-c-brand-soft);
}

.catalog-search-clear {
  position: absolute;
  right: 0.5rem;
  width: 1.75rem;
  height: 1.75rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 50%;
  background: transparent;
  color: var(--vp-c-text-2);
  font-size: 1.2rem;
  line-height: 1;
  cursor: pointer;
}

.catalog-search-clear:hover {
  background-color: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
}

.catalog-filter-group {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.catalog-filter-label {
  font-size: 0.78rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--vp-c-text-2);
}

.catalog-pill-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.catalog-pill,
.catalog-course-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.32rem 0.72rem;
  font-size: 0.84rem;
  font-weight: 500;
  line-height: 1.3;
  color: var(--vp-c-text-1);
  background-color: var(--vp-c-bg);
  border: 1px solid var(--vp-c-border);
  border-radius: 999px;
  cursor: pointer;
  transition: border-color 0.15s ease, background-color 0.15s ease, color 0.15s ease;
}

.catalog-course-badge {
  border-radius: 0.45rem;
  font-family: var(--vp-font-family-mono);
  font-size: 0.8rem;
}

.catalog-badge-count {
  font-family: var(--vp-font-family-base);
  color: var(--vp-c-text-2);
}

.catalog-pill:hover,
.catalog-course-badge:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.catalog-pill.is-active,
.catalog-course-badge.is-active {
  background-color: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-bg);
}

.catalog-course-badge.is-active .catalog-badge-count {
  color: var(--vp-c-bg);
  opacity: 0.9;
}

.catalog-alphabet-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
}

.catalog-letter-btn {
  min-width: 1.95rem;
  height: 1.95rem;
  padding: 0 0.35rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
  background-color: var(--vp-c-bg);
  border: 1px solid var(--vp-c-border);
  border-radius: 0.375rem;
  cursor: pointer;
  transition: border-color 0.15s ease, background-color 0.15s ease, color 0.15s ease;
}

.catalog-letter-all {
  padding: 0 0.6rem;
}

.catalog-letter-btn:hover:not(:disabled) {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.catalog-letter-btn.is-active {
  background-color: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-bg);
}

.catalog-letter-btn:disabled {
  opacity: 0.38;
  cursor: not-allowed;
  background-color: var(--vp-c-bg-soft);
}

.catalog-pill:focus-visible,
.catalog-course-badge:focus-visible,
.catalog-letter-btn:focus-visible,
.catalog-reset-btn:focus-visible,
.catalog-reset-link:focus-visible,
.catalog-table-badge:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

.catalog-table-wrapper {
  width: 100%;
  overflow-x: auto;
  border: 1px solid var(--vp-c-border);
  border-radius: 0.625rem;
  background-color: var(--vp-c-bg);
}

.catalog-table {
  display: table !important;
  width: 100%;
  margin: 0 !important;
  border-collapse: collapse;
  font-size: 0.9rem;
}

.catalog-table thead {
  background-color: var(--vp-c-bg-soft);
}

.catalog-table th,
.catalog-table td {
  padding: 0.7rem 0.85rem;
  text-align: left;
  vertical-align: top;
  border: none !important;
  border-bottom: 1px solid var(--vp-c-divider) !important;
}

.catalog-table th {
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  color: var(--vp-c-text-2);
  white-space: nowrap;
}

.catalog-table tbody tr {
  background-color: transparent !important;
  transition: background-color 0.12s ease;
}

.catalog-table tbody tr:hover {
  background-color: var(--vp-c-bg-soft) !important;
}

.catalog-table tbody tr:last-child td {
  border-bottom: none !important;
}

.col-title {
  min-width: 13rem;
}

.col-course {
  width: 5.5rem;
  white-space: nowrap;
}

.col-semester {
  width: 6.75rem;
  white-space: nowrap;
}

.col-summary {
  min-width: 16rem;
}

.catalog-item-link {
  font-weight: 600;
  color: var(--vp-c-brand-1);
  text-decoration: none;
}

.catalog-item-link:hover {
  text-decoration: underline;
}

.catalog-item-code {
  margin-top: 0.2rem;
  font-family: var(--vp-font-family-mono);
  font-size: 0.76rem;
  color: var(--vp-c-text-2);
  word-break: break-word;
}

.catalog-table-badge {
  display: inline-block;
  padding: 0.18rem 0.5rem;
  font-family: var(--vp-font-family-mono);
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  background-color: var(--vp-c-brand-soft);
  border: 1px solid transparent;
  border-radius: 0.375rem;
  cursor: pointer;
}

.catalog-table-badge:hover {
  border-color: var(--vp-c-brand-1);
}

.catalog-semester-text {
  font-size: 0.84rem;
  color: var(--vp-c-text-2);
}

.catalog-summary-text {
  font-size: 0.85rem;
  line-height: 1.45;
  color: var(--vp-c-text-2);
}

.catalog-summary-empty {
  color: var(--vp-c-text-3);
}

.catalog-empty-state {
  padding: 2.25rem 1.25rem;
  text-align: center;
  background-color: var(--vp-c-bg-soft);
  border: 1px dashed var(--vp-c-border);
  border-radius: 0.625rem;
}

.catalog-empty-title {
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.catalog-empty-hint {
  margin: 0.4rem 0 1rem;
  font-size: 0.88rem;
  color: var(--vp-c-text-2);
}

.catalog-reset-btn {
  padding: 0.5rem 1rem;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--vp-c-bg);
  background-color: var(--vp-c-brand-1);
  border: 1px solid var(--vp-c-brand-1);
  border-radius: 0.5rem;
  cursor: pointer;
}

.catalog-reset-btn:hover {
  opacity: 0.9;
}

@media (max-width: 768px) {
  .col-summary {
    display: none;
  }
}
</style>
