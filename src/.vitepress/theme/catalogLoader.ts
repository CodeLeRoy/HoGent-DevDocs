import type { ContentData } from 'vitepress'

export type SemesterCode = 'SEM1' | 'SEM2' | 'SEM3' | 'SEM4'

export interface ContentItem {
  titel: string
  vak: string
  semester: SemesterCode
  url: string
  samenvatting?: string
  tags?: string[]
  foutcode?: string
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

const formatSlugFallbackTitle = (slug: string): string => {
  const cleaned = slug.replace(/[-_]+/g, ' ').trim()

  if (cleaned === '') {
    return slug
  }

  return `${cleaned.charAt(0).toUpperCase()}${cleaned.slice(1)}`
}

const resolveSemester = (courseCode: string, rawSemester: unknown): SemesterCode => {
  if (typeof rawSemester === 'string') {
    const normalized = rawSemester.trim().toUpperCase()
    if (VALID_SEMESTERS.has(normalized as SemesterCode)) {
      return normalized as SemesterCode
    }
  }

  return COURSE_TO_SEMESTER[courseCode] ?? 'SEM4'
}

const stripInlineMarkdown = (line: string): string => {
  return line
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/__([^_]+)__/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/_([^_]+)_/g, '$1')
    .replace(/\\\((.*?)\\\)/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

const truncateSummary = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) {
    return text
  }

  const sliced = text.slice(0, maxLength)
  const lastSpaceIndex = sliced.lastIndexOf(' ')
  const cutPoint = lastSpaceIndex > Math.floor(maxLength * 0.6) ? lastSpaceIndex : maxLength

  return `${sliced.slice(0, cutPoint).replace(/[.,;:!?-]+$/, '')}…`
}

const extractSummary = (rawSource?: string): string | undefined => {
  if (typeof rawSource !== 'string' || rawSource.trim() === '') {
    return undefined
  }

  const withoutFrontmatter = rawSource.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '')
  const withoutCodeBlocks = withoutFrontmatter.replace(/```[\s\S]*?```/g, '')
  const lines = withoutCodeBlocks.split(/\r?\n/)

  for (const rawLine of lines) {
    const trimmed = rawLine.trim()

    if (
      trimmed === '' ||
      trimmed.startsWith('#') ||
      trimmed.startsWith('>') ||
      trimmed.startsWith('|') ||
      trimmed.startsWith('---') ||
      trimmed.startsWith('***') ||
      /^[-*+]\s+/.test(trimmed) ||
      /^\d+\.\s+/.test(trimmed)
    ) {
      continue
    }

    const cleaned = stripInlineMarkdown(trimmed)

    if (cleaned.length >= 12) {
      return truncateSummary(cleaned, 145)
    }
  }

  return undefined
}

const isIndexPage = (url: string): boolean => {
  const lower = url.toLowerCase()
  return lower.endsWith('/') || lower.endsWith('/index') || lower.endsWith('/index.html')
}

const normalizeUrl = (rawUrl: string): string => {
  const withoutHtml = rawUrl.replace(/\.html$/i, '')
  return withoutHtml.startsWith('/') ? withoutHtml : `/${withoutHtml}`
}

const extractPathInfo = (normalizedUrl: string): { folder: string; slug: string } => {
  const segments = normalizedUrl.split('/').filter((segment) => {
    return segment !== ''
  })
  const slug = segments[segments.length - 1] ?? ''
  const folder = segments[segments.length - 2] ?? ''

  return { folder, slug }
}

const normalizeTags = (rawTags: unknown): string[] | undefined => {
  if (!Array.isArray(rawTags)) {
    return undefined
  }

  const cleaned = rawTags
    .filter((tag): tag is string => {
      return typeof tag === 'string' && tag.trim() !== ''
    })
    .map((tag) => {
      return tag.trim()
    })

  return cleaned.length > 0 ? cleaned : undefined
}

export const transformCatalogPages = (rawData: ContentData[]): ContentItem[] => {
  const items: ContentItem[] = []

  for (const page of rawData) {
    if (isIndexPage(page.url)) {
      continue
    }

    const url = normalizeUrl(page.url)
    const { folder, slug } = extractPathInfo(url)
    const frontmatter = page.frontmatter ?? {}

    const rawTitle = frontmatter.titel ?? frontmatter.title
    const titel =
      typeof rawTitle === 'string' && rawTitle.trim() !== ''
        ? rawTitle.trim()
        : formatSlugFallbackTitle(slug)

    const rawCourse = frontmatter.vak
    const vak =
      typeof rawCourse === 'string' && rawCourse.trim() !== ''
        ? rawCourse.trim().toUpperCase()
        : folder.toUpperCase()

    const semester = resolveSemester(vak, frontmatter.semester)
    const samenvatting = extractSummary(page.src)
    const tags = normalizeTags(frontmatter.tags)
    const foutcode =
      typeof frontmatter.foutcode === 'string' && frontmatter.foutcode.trim() !== ''
        ? frontmatter.foutcode.trim()
        : undefined

    items.push({
      titel,
      vak,
      semester,
      url,
      samenvatting,
      tags,
      foutcode
    })
  }

  items.sort((a, b) => {
    return a.titel.localeCompare(b.titel, 'nl')
  })

  return items
}
