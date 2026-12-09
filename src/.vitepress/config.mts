import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig, type DefaultTheme } from 'vitepress'

type CategoryName = 'begrippen' | 'errors'
type SemesterCode = 'SEM1' | 'SEM2' | 'SEM3' | 'SEM4'

interface FrontmatterData {
  titel?: string
  semester?: string
}

interface SemesterDefinition {
  code: SemesterCode
  label: string
  collapsed: boolean
  preferredCourses: readonly string[]
}

interface CourseSummary {
  code: string
  count: number
}

interface CourseSidebarGroup {
  code: string
  items: DefaultTheme.SidebarItem[]
}

const CONTENT_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'content')

const SEMESTERS: readonly SemesterDefinition[] = [
  {
    code: 'SEM1',
    label: 'Semester 1',
    collapsed: false,
    preferredCourses: ['PRGB', 'DW1', 'DB', 'SO1', 'WEB1']
  },
  {
    code: 'SEM2',
    label: 'Semester 2',
    collapsed: true,
    preferredCourses: ['PRG1', 'PG1', 'DW2', 'SO2', 'WEB2']
  },
  {
    code: 'SEM3',
    label: 'Semester 3',
    collapsed: true,
    preferredCourses: ['PRG2', 'PG2', 'WEB3', 'CLOUD']
  },
  {
    code: 'SEM4',
    label: 'Semester 4',
    collapsed: true,
    preferredCourses: []
  }
]

const VALID_SEMESTER_CODES = new Set<SemesterCode>(['SEM1', 'SEM2', 'SEM3', 'SEM4'])

const unquoteYamlValue = (rawValue: string): string => {
  const trimmed = rawValue.trim()

  if (trimmed.length >= 2 && trimmed.startsWith('"') && trimmed.endsWith('"')) {
    return trimmed.slice(1, -1).replace(/\\"/g, '"')
  }

  if (trimmed.length >= 2 && trimmed.startsWith("'") && trimmed.endsWith("'")) {
    return trimmed.slice(1, -1).replace(/''/g, "'")
  }

  return trimmed
}

const parseFrontmatter = (markdownContent: string): FrontmatterData => {
  const match = markdownContent.match(/^---\r?\n([\s\S]*?)\r?\n---/)

  if (match === null) {
    return {}
  }

  const data: FrontmatterData = {}
  const lines = match[1].split(/\r?\n/)

  for (const line of lines) {
    const keyValueMatch = line.match(/^([a-zA-Z0-9_-]+):\s*(.*)$/)

    if (keyValueMatch === null) {
      continue
    }

    const key = keyValueMatch[1].trim()
    const value = unquoteYamlValue(keyValueMatch[2])

    if (key === 'titel' && value !== '') {
      data.titel = value
    } else if (key === 'semester' && value !== '') {
      data.semester = value.toUpperCase()
    }
  }

  return data
}

const formatSlugFallbackTitle = (slug: string): string => {
  const cleaned = slug.replace(/[-_]+/g, ' ').trim()

  if (cleaned === '') {
    return slug
  }

  return `${cleaned.charAt(0).toUpperCase()}${cleaned.slice(1)}`
}

const resolveSemesterCode = (
  courseCode: string,
  detectedSemester?: string
): SemesterCode => {
  if (
    detectedSemester !== undefined &&
    VALID_SEMESTER_CODES.has(detectedSemester as SemesterCode)
  ) {
    return detectedSemester as SemesterCode
  }

  const matchedSemester = SEMESTERS.find((semester) => {
    return semester.preferredCourses.includes(courseCode)
  })

  if (matchedSemester !== undefined) {
    return matchedSemester.code
  }

  return 'SEM4'
}

const readCourseSummary = (
  courseFolderName: string,
  courseDirPath: string
): { semesterCode: SemesterCode; summary: CourseSummary } | null => {
  const entries = fs.readdirSync(courseDirPath, { withFileTypes: true })
  const markdownFiles = entries.filter((entry) => {
    return (
      entry.isFile() &&
      entry.name.toLowerCase().endsWith('.md') &&
      entry.name.toLowerCase() !== 'index.md'
    )
  })

  if (markdownFiles.length === 0) {
    return null
  }

  const courseCode = courseFolderName.toUpperCase()
  let detectedSemester: string | undefined

  for (const fileEntry of markdownFiles) {
    const fullPath = path.join(courseDirPath, fileEntry.name)
    const rawContent = fs.readFileSync(fullPath, 'utf8')
    const frontmatter = parseFrontmatter(rawContent)

    if (frontmatter.semester !== undefined) {
      detectedSemester = frontmatter.semester
      break
    }
  }

  return {
    semesterCode: resolveSemesterCode(courseCode, detectedSemester),
    summary: {
      code: courseCode,
      count: markdownFiles.length
    }
  }
}

const sortCoursesForSemester = <T extends { code: string }>(
  courses: T[],
  preferredOrder: readonly string[]
): T[] => {
  return [...courses].sort((a, b) => {
    const indexA = preferredOrder.indexOf(a.code)
    const indexB = preferredOrder.indexOf(b.code)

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
}

const buildCategorySidebar = (category: CategoryName): DefaultTheme.SidebarItem[] => {
  const categoryDir = path.join(CONTENT_ROOT, category)
  const coursesBySemester = new Map<SemesterCode, CourseSummary[]>([
    ['SEM1', []],
    ['SEM2', []],
    ['SEM3', []],
    ['SEM4', []]
  ])

  if (fs.existsSync(categoryDir)) {
    const subdirectories = fs
      .readdirSync(categoryDir, { withFileTypes: true })
      .filter((entry) => {
        return entry.isDirectory()
      })

    for (const subdirectory of subdirectories) {
      const courseDirPath = path.join(categoryDir, subdirectory.name)
      const result = readCourseSummary(subdirectory.name, courseDirPath)

      if (result === null) {
        continue
      }

      coursesBySemester.get(result.semesterCode)?.push(result.summary)
    }
  }

  const overviewGroup: DefaultTheme.SidebarItem =
    category === 'begrippen'
      ? {
          text: 'Begrippen (A-Z)',
          collapsed: false,
          items: [{ text: 'Alle begrippen doorzoeken', link: '/content/begrippen/' }]
        }
      : {
          text: 'Errors Eerste Hulp',
          collapsed: false,
          items: [{ text: 'Alle errors doorzoeken', link: '/content/errors/' }]
        }

  const semesterGroups: DefaultTheme.SidebarItem[] = SEMESTERS.map((semester) => {
    const semesterCourses = coursesBySemester.get(semester.code) ?? []
    const sortedCourses = sortCoursesForSemester(
      semesterCourses,
      semester.preferredCourses
    )

    const items: DefaultTheme.SidebarItem[] =
      sortedCourses.length > 0
        ? sortedCourses.map((course) => {
            return {
              text: `${course.code} (${course.count})`,
              link: `/content/${category}/?vak=${course.code}`
            }
          })
        : [
            {
              text: 'Binnenkort beschikbaar...',
              link: `/content/${category}/`
            }
          ]

    return {
      text: semester.label,
      collapsed: semester.collapsed,
      items
    }
  })

  return [overviewGroup, ...semesterGroups]
}

const buildCheatsheetsSidebar = (): DefaultTheme.SidebarItem[] => {
  const cheatsheetsDir = path.join(CONTENT_ROOT, 'cheatsheets')
  const preferredOrder = [
    'DB',
    'DW1',
    'DW2',
    'PRGB',
    'PRG1',
    'PRG2',
    'SO1',
    'SO2',
    'WEB1',
    'WEB2',
    'WEB3',
    'CLOUD',
    'ALGEMEEN'
  ]

  const groups: CourseSidebarGroup[] = []

  if (fs.existsSync(cheatsheetsDir)) {
    const subdirectories = fs
      .readdirSync(cheatsheetsDir, { withFileTypes: true })
      .filter((entry) => {
        return entry.isDirectory()
      })

    for (const subdirectory of subdirectories) {
      const folderPath = path.join(cheatsheetsDir, subdirectory.name)
      const folderLower = subdirectory.name.toLowerCase()
      const markdownFiles = fs
        .readdirSync(folderPath, { withFileTypes: true })
        .filter((entry) => {
          return (
            entry.isFile() &&
            entry.name.toLowerCase().endsWith('.md') &&
            entry.name.toLowerCase() !== 'index.md'
          )
        })

      if (markdownFiles.length === 0) {
        continue
      }

      const items = markdownFiles.map((fileEntry) => {
        const rawContent = fs.readFileSync(path.join(folderPath, fileEntry.name), 'utf8')
        const frontmatter = parseFrontmatter(rawContent)
        const slug = fileEntry.name.replace(/\.md$/i, '')

        return {
          text: frontmatter.titel ?? formatSlugFallbackTitle(slug),
          link: `/content/cheatsheets/${folderLower}/${slug}`
        }
      })

      items.sort((a, b) => {
        return a.text.localeCompare(b.text, 'nl')
      })

      groups.push({
        code: subdirectory.name.toUpperCase(),
        items
      })
    }
  }

  const sortedGroups = sortCoursesForSemester(groups, preferredOrder)

  return [
    {
      text: 'Cheat Sheets',
      collapsed: false,
      items: [{ text: 'Overzicht (A-Z)', link: '/content/cheatsheets/' }]
    },
    ...sortedGroups.map((group) => {
      return {
        text: group.code,
        collapsed: false,
        items: group.items
      }
    })
  ]
}

const buildWerkwijzersSidebar = (): DefaultTheme.SidebarItem[] => {
  const werkwijzersDir = path.join(CONTENT_ROOT, 'werkwijzers')
  const items: Array<{ text: string; link: string }> = []

  if (fs.existsSync(werkwijzersDir)) {
    const entries = fs.readdirSync(werkwijzersDir, { withFileTypes: true })

    for (const entry of entries) {
      if (
        entry.isFile() &&
        entry.name.toLowerCase().endsWith('.md') &&
        entry.name.toLowerCase() !== 'index.md'
      ) {
        const rawContent = fs.readFileSync(path.join(werkwijzersDir, entry.name), 'utf8')
        const frontmatter = parseFrontmatter(rawContent)
        const slug = entry.name.replace(/\.md$/i, '')

        items.push({
          text: frontmatter.titel ?? formatSlugFallbackTitle(slug),
          link: `/content/werkwijzers/${slug}`
        })
      }
    }
  }

  items.sort((a, b) => {
    return a.text.localeCompare(b.text, 'nl')
  })

  return [
    {
      text: 'Werkwijzers',
      collapsed: false,
      items: [
        { text: 'Overzicht (A-Z)', link: '/content/werkwijzers/' },
        ...items
      ]
    }
  ]
}

export default defineConfig({
  base: '/HoGent-DevDocs/',
  cleanUrls: true,
  router: {
    prefetchLinks: false
  },
  transformPageData: (pageData) => {
    const normalizedPath = pageData.relativePath.replace(/\\/g, '/')
    const isCatalogEntry =
      /^content\/(begrippen|errors)\/[^/]+\/[^/]+\.md$/i.test(normalizedPath) &&
      !normalizedPath.toLowerCase().endsWith('/index.md')

    if (isCatalogEntry) {
      pageData.frontmatter.prev = false
      pageData.frontmatter.next = false
    }
  },
  title: 'HoGent Development Documents',
  description: 'Kennisbank Graduaat Programmeren — HoGent',
  lang: 'nl-BE',
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/HoGent-DevDocs/favicon.svg' }]
  ],
  themeConfig: {
    siteTitle: false,
    logo: {
      light: '/logo-pos.svg',
      dark: '/logo-neg.svg',
      alt: 'HoGent DevDocs'
    },
    search: {
      provider: 'local'
    },
    nav: [
      { text: 'Begrippen', link: '/content/begrippen/' },
      { text: 'Errors', link: '/content/errors/' },
      {
        text: 'Gidsen',
        items: [
          { text: 'Cross-Course & Rosetta Stone', link: '/content/cross-course/' },
          { text: 'Cheat Sheets', link: '/content/cheatsheets/' },
          { text: 'Werkwijzers', link: '/content/werkwijzers/' },
          { text: 'Semester Starter-Kits', link: '/content/starter-kits/' }
        ]
      }
    ],
    sidebar: {
      '/content/begrippen/': buildCategorySidebar('begrippen'),
      '/content/cross-course/': [
        {
          text: 'Cross-Course & Rosetta Stone',
          collapsed: false,
          items: [
            { text: 'Overzicht & Huisstijl', link: '/content/cross-course/' },
            { text: 'Rosetta Stone: C# vs. SQL vs. TS', link: '/content/cross-course/rosetta-stone-csharp-sql-ts' },
            { text: 'ERD vs. UML & EF Core', link: '/content/cross-course/erd-vs-uml-en-orm' },
            { text: 'Request-Response Architectuur', link: '/content/cross-course/request-response-architectuur' }
          ]
        }
      ],
      '/content/errors/': buildCategorySidebar('errors'),
      '/content/cheatsheets/': buildCheatsheetsSidebar(),
      '/content/werkwijzers/': buildWerkwijzersSidebar(),
      '/content/starter-kits/': [
        {
          text: 'Semester Starter-Kits',
          collapsed: false,
          items: [
            { text: 'Overzicht & Algemene Setup', link: '/content/starter-kits/' },
            { text: 'Semester 1 (SEM1)', link: '/content/starter-kits/sem1-starter-kit' },
            { text: 'Semester 2 (SEM2)', link: '/content/starter-kits/sem2-starter-kit' },
            { text: 'Semester 3 (SEM3)', link: '/content/starter-kits/sem3-starter-kit' }
          ]
        }
      ]
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/CodeLeRoy/HoGent-DevDocs' }
    ],
    footer: {
      message:
        'Onafhankelijk studenteninitiatief voor Graduaat Programmeren — geen officiële publicatie van HOGENT. Naam en logo zijn ter illustratie opgenomen.'
    }
  }
})
