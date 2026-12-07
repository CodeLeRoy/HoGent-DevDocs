<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import type { SemesterCode } from '../catalogLoader'

type BadgeCategory = 'begrippen' | 'errors'

const SEMESTER_LABELS: Readonly<Record<SemesterCode, string>> = {
  SEM1: 'Semester 1',
  SEM2: 'Semester 2',
  SEM3: 'Semester 3',
  SEM4: 'Semester 4'
}

const VALID_SEMESTERS = new Set<SemesterCode>(['SEM1', 'SEM2', 'SEM3', 'SEM4'])

const COURSE_TO_SEMESTER: Readonly<Record<string, SemesterCode>> = {
  PRGB: 'SEM1',
  DW1: 'SEM1',
  DB: 'SEM1',
  SO1: 'SEM1',
  WEB1: 'SEM1',
  PRG1: 'SEM2',
  PG1: 'SEM2',
  DW2: 'SEM2',
  SO2: 'SEM2',
  WEB2: 'SEM2',
  PRG2: 'SEM3',
  PG2: 'SEM3',
  WEB3: 'SEM3',
  CLOUD: 'SEM3'
}

const { frontmatter, page } = useData()

const pathInfo = computed<{ category: BadgeCategory; folder: string } | null>(() => {
  const relativePath = page.value.relativePath.replace(/\\/g, '/')
  const match = relativePath.match(/^content\/(begrippen|errors)\/([^/]+)\/([^/]+)\.md$/i)

  if (match === null) {
    return null
  }

  const fileName = match[3].toLowerCase()
  if (fileName === 'index') {
    return null
  }

  return {
    category: match[1].toLowerCase() as BadgeCategory,
    folder: match[2]
  }
})

const shouldRender = computed<boolean>(() => {
  return pathInfo.value !== null
})

const entryType = computed<'begrip' | 'error'>(() => {
  return pathInfo.value?.category === 'errors' ? 'error' : 'begrip'
})

const categoryLabel = computed<string>(() => {
  if (pathInfo.value === null) {
    return ''
  }

  return pathInfo.value.category === 'errors' ? 'Error' : 'Begrip'
})

const categoryOverviewUrl = computed<string>(() => {
  if (pathInfo.value === null) {
    return '/'
  }

  return withBase(`/content/${pathInfo.value.category}/`)
})

const courseCode = computed<string>(() => {
  const rawCourse = frontmatter.value.vak

  if (typeof rawCourse === 'string' && rawCourse.trim() !== '') {
    return rawCourse.trim().toUpperCase()
  }

  return pathInfo.value !== null ? pathInfo.value.folder.toUpperCase() : ''
})

const semesterCode = computed<SemesterCode>(() => {
  const rawSemester = frontmatter.value.semester

  if (typeof rawSemester === 'string') {
    const normalized = rawSemester.trim().toUpperCase()
    if (VALID_SEMESTERS.has(normalized as SemesterCode)) {
      return normalized as SemesterCode
    }
  }

  return COURSE_TO_SEMESTER[courseCode.value] ?? 'SEM4'
})

const semesterLabel = computed<string>(() => {
  return SEMESTER_LABELS[semesterCode.value]
})

const semesterAccentClass = computed<string>(() => {
  return `badge-sem-${semesterCode.value.toLowerCase()}`
})

const relatedCourses = computed<string[]>(() => {
  const rawRelated = frontmatter.value.gerelateerde_vakken

  if (Array.isArray(rawRelated)) {
    return rawRelated
      .filter((item): item is string => {
        return typeof item === 'string' && item.trim() !== ''
      })
      .map((item) => {
        return item.trim()
      })
  }

  if (typeof rawRelated === 'string' && rawRelated.trim() !== '') {
    return rawRelated
      .split(',')
      .map((item) => {
        return item.trim()
      })
      .filter((item) => {
        return item !== ''
      })
  }

  return []
})

const buildOverviewFilterUrl = (paramName: 'vak' | 'semester', value: string): string => {
  if (pathInfo.value === null) {
    return withBase('/')
  }

  const encoded = encodeURIComponent(value)
  return withBase(`/content/${pathInfo.value.category}/?${paramName}=${encoded}`)
}
</script>

<template>
  <aside
    v-if="shouldRender"
    class="page-badges-bar"
    :data-entry-type="entryType"
    aria-label="Pagina-metadata"
  >
    <div class="page-badges-primary">
      <a
        :href="categoryOverviewUrl"
        class="page-badge"
        :class="pathInfo?.category === 'errors' ? 'badge-category-error' : 'badge-category-begrip'"
      >
        {{ categoryLabel }}
      </a>

      <a
        :href="buildOverviewFilterUrl('semester', semesterCode)"
        class="page-badge badge-semester"
      >
        {{ semesterLabel }}
      </a>

      <a
        v-if="courseCode !== ''"
        :href="buildOverviewFilterUrl('vak', courseCode)"
        class="page-badge badge-course"
        :class="semesterAccentClass"
      >
        {{ courseCode }}
      </a>
    </div>

    <div v-if="relatedCourses.length > 0" class="page-badges-related">
      <span class="page-badges-related-label">Gerelateerd:</span>
      <a
        v-for="related in relatedCourses"
        :key="related"
        :href="buildOverviewFilterUrl('vak', related)"
        class="page-badge badge-related"
        :title="`Filter overzicht op ${related}`"
      >
        {{ related }}
      </a>
    </div>
  </aside>
</template>

<style scoped>
.page-badges-bar {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  margin-bottom: 1.25rem;
  padding-bottom: 0.9rem;
  border-bottom: 1px solid var(--vp-c-divider);
}

.page-badges-primary,
.page-badges-related {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem;
}

.page-badges-related-label {
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--vp-c-text-2);
  margin-right: 0.15rem;
}

.page-badge {
  display: inline-flex;
  align-items: center;
  padding: 0.22rem 0.62rem;
  font-size: 0.78rem;
  font-weight: 600;
  line-height: 1.3;
  border-radius: 999px;
  border: 1px solid transparent;
  text-decoration: none;
  transition: border-color 0.15s ease, background-color 0.15s ease, transform 0.12s ease;
}

.page-badge:hover {
  transform: translateY(-1px);
  text-decoration: none;
}

.badge-category-begrip {
  background-color: var(--hogent-ink);
  color: var(--hogent-paper);
}

.badge-category-begrip:hover {
  background-color: var(--hogent-blue);
  color: #ffffff;
}

.badge-category-error {
  background-color: var(--hogent-magenta);
  color: #ffffff;
}

.badge-category-error:hover {
  opacity: 0.9;
}

.badge-semester {
  background-color: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  border-color: var(--vp-c-border);
}

.badge-semester:hover {
  border-color: var(--hogent-blue);
  color: var(--hogent-blue);
}

.badge-course {
  font-family: var(--vp-font-family-mono);
  border-radius: 0.4rem;
}

.badge-sem-sem1 {
  background-color: var(--hogent-blue-soft);
  color: var(--hogent-blue);
  border-color: transparent;
}

.badge-sem-sem1:hover {
  border-color: var(--hogent-blue);
}

.badge-sem-sem2 {
  background-color: var(--hogent-teal-soft);
  color: var(--hogent-teal);
  border-color: transparent;
}

.badge-sem-sem2:hover {
  border-color: var(--hogent-teal);
}

.badge-sem-sem3 {
  background-color: var(--hogent-magenta-soft);
  color: var(--hogent-magenta);
  border-color: transparent;
}

.badge-sem-sem3:hover {
  border-color: var(--hogent-magenta);
}

.badge-sem-sem4 {
  background-color: var(--hogent-amber-soft);
  color: var(--hogent-amber);
  border-color: transparent;
}

.badge-sem-sem4:hover {
  border-color: var(--hogent-amber);
}

.badge-related {
  background-color: transparent;
  color: var(--vp-c-text-2);
  border-color: var(--vp-c-border);
  font-weight: 500;
  font-size: 0.75rem;
}

.badge-related:hover {
  color: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  background-color: var(--vp-c-bg-soft);
}
</style>
