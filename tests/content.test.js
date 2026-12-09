import test from 'node:test'
import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'

const SRC_ROOT = path.resolve('src')
const CONTENT_ROOT = path.resolve('src/content')
const VALID_SEMESTERS = new Set(['SEM1', 'SEM2', 'SEM3', 'SEM4'])
const VALID_COURSE_CODES = new Set([
  'PRGB',
  'DW1',
  'DB',
  'SO1',
  'WEB1',
  'PRG1',
  'DW2',
  'SO2',
  'WEB2',
  'PRG2',
  'WEB3',
  'CLOUD'
])

const walkMarkdownFiles = (dir, options = {}) => {
  const { excludeIndex = false } = options

  if (!fs.existsSync(dir)) {
    return []
  }

  const entries = fs.readdirSync(dir, { withFileTypes: true })
  let files = []

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name)

    if (entry.isDirectory()) {
      if (entry.name.startsWith('.')) {
        continue
      }
      files = files.concat(walkMarkdownFiles(fullPath, options))
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith('.md')) {
      if (excludeIndex && entry.name.toLowerCase() === 'index.md') {
        continue
      }
      files.push(fullPath)
    }
  }

  return files
}

const unquote = (value) => {
  const trimmed = value.trim()

  if (trimmed.length >= 2 && trimmed.startsWith('"') && trimmed.endsWith('"')) {
    return trimmed.slice(1, -1).replace(/\\"/g, '"')
  }

  if (trimmed.length >= 2 && trimmed.startsWith("'") && trimmed.endsWith("'")) {
    return trimmed.slice(1, -1).replace(/''/g, "'")
  }

  return trimmed
}

const parseFrontmatter = (content) => {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/)

  if (match === null) {
    return null
  }

  const data = {}
  const lines = match[1].split(/\r?\n/)
  let activeListKey = null

  for (const line of lines) {
    if (activeListKey !== null) {
      const listItemMatch = line.match(/^\s+-\s+(.*)$/)
      if (listItemMatch !== null) {
        data[activeListKey].push(unquote(listItemMatch[1]))
        continue
      }
      activeListKey = null
    }

    const kv = line.match(/^([a-zA-Z0-9_-]+):\s*(.*)$/)

    if (kv === null) {
      continue
    }

    const key = kv[1].trim()
    const rawValue = kv[2].trim()

    if (rawValue === '') {
      data[key] = []
      activeListKey = key
    } else {
      data[key] = rawValue
    }
  }

  return data
}

const parseRelatedCourses = (rawValue) => {
  if (rawValue === undefined || rawValue === null) {
    return []
  }

  if (Array.isArray(rawValue)) {
    return rawValue
      .map((item) => {
        return unquote(String(item))
      })
      .filter((item) => {
        return item !== ''
      })
  }

  const trimmed = String(rawValue).trim()

  if (trimmed === '' || trimmed === '[]') {
    return []
  }

  if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
    return trimmed
      .slice(1, -1)
      .split(',')
      .map((item) => {
        return unquote(item)
      })
      .filter((item) => {
        return item !== ''
      })
  }

  return unquote(trimmed)
    .split(',')
    .map((item) => {
      return item.trim()
    })
    .filter((item) => {
      return item !== ''
    })
}

const getExistingCourseFolders = () => {
  const folders = new Set()

  for (const category of ['begrippen', 'errors']) {
    const categoryDir = path.join(CONTENT_ROOT, category)

    if (!fs.existsSync(categoryDir)) {
      continue
    }

    const entries = fs.readdirSync(categoryDir, { withFileTypes: true })
    for (const entry of entries) {
      if (entry.isDirectory()) {
        folders.add(entry.name.toUpperCase())
      }
    }
  }

  return folders
}

const resolveInternalLinkCandidates = (sourceFile, rawTarget) => {
  const withoutHashOrQuery = rawTarget.split('#')[0].split('?')[0].trim()

  if (withoutHashOrQuery === '') {
    return null
  }

  let basePath

  if (withoutHashOrQuery.startsWith('/')) {
    const strippedBase = withoutHashOrQuery
      .replace(/^\/HoGent-DevDocs\//i, '/')
      .replace(/^\/+/, '')
    basePath = path.resolve(SRC_ROOT, strippedBase)
  } else {
    basePath = path.resolve(path.dirname(sourceFile), withoutHashOrQuery)
  }

  if (withoutHashOrQuery.toLowerCase().endsWith('.md')) {
    return [basePath]
  }

  return [`${basePath}.md`, path.join(basePath, 'index.md')]
}

test('Valideer frontmatter en vak-submappen voor alle begrippen en errors', () => {
  const errors = []
  let checkedFiles = 0

  for (const category of ['begrippen', 'errors']) {
    const categoryDir = path.join(CONTENT_ROOT, category)
    const files = walkMarkdownFiles(categoryDir, { excludeIndex: true })

    for (const file of files) {
      checkedFiles++
      const relPath = path.relative(process.cwd(), file)
      const raw = fs.readFileSync(file, 'utf8')
      const fm = parseFrontmatter(raw)

      if (fm === null) {
        errors.push(`${relPath}: Geen geldige YAML frontmatter gevonden.`)
        continue
      }

      const type = typeof fm.type === 'string' ? unquote(fm.type) : ''
      const slug = typeof fm.slug === 'string' ? unquote(fm.slug) : ''
      const titel = typeof fm.titel === 'string' ? unquote(fm.titel) : ''
      const vak = typeof fm.vak === 'string' ? unquote(fm.vak) : ''
      const semester = typeof fm.semester === 'string' ? unquote(fm.semester) : ''

      const expectedType = category === 'begrippen' ? 'begrip' : 'error'
      if (type !== expectedType) {
        errors.push(`${relPath}: Verwacht type="${expectedType}", kreeg "${type || 'ontbreekt'}".`)
      }

      if (slug === '' || titel === '' || vak === '' || semester === '') {
        errors.push(`${relPath}: Verplichte velden ontbreken (slug, titel, vak of semester).`)
      }

      if (semester !== '' && !VALID_SEMESTERS.has(semester)) {
        errors.push(`${relPath}: Ongeldig semester "${semester}" (moet SEM1, SEM2, SEM3 of SEM4 zijn).`)
      }

      const parentFolder = path.basename(path.dirname(file)).toLowerCase()
      if (vak !== '' && parentFolder !== category && parentFolder !== vak.toLowerCase()) {
        errors.push(`${relPath}: Submap "${parentFolder}" komt niet overeen met vak "${vak}".`)
      }
    }
  }

  assert.ok(checkedFiles > 0, 'Geen Markdown-bestanden gevonden in src/content/begrippen of src/content/errors.')
  assert.equal(
    errors.length,
    0,
    `Validatiefouten gevonden:\n${errors
      .map((err) => {
        return ` - ${err}`
      })
      .join('\n')}`
  )
})

test('Valideer frontmatter voor alle cheat sheets en werkwijzers', () => {
  const errors = []
  let checkedFiles = 0

  const sections = [
    { folder: 'cheatsheets', expectedType: 'cheatsheet' },
    { folder: 'werkwijzers', expectedType: 'werkwijzer' }
  ]

  for (const section of sections) {
    const sectionDir = path.join(CONTENT_ROOT, section.folder)
    const files = walkMarkdownFiles(sectionDir, { excludeIndex: true })

    for (const file of files) {
      checkedFiles++
      const relPath = path.relative(process.cwd(), file)
      const raw = fs.readFileSync(file, 'utf8')
      const fm = parseFrontmatter(raw)

      if (fm === null) {
        errors.push(`${relPath}: Geen geldige YAML frontmatter gevonden.`)
        continue
      }

      const type = typeof fm.type === 'string' ? unquote(fm.type) : ''
      const titel = typeof fm.titel === 'string' ? unquote(fm.titel) : ''
      const vak = typeof fm.vak === 'string' ? unquote(fm.vak) : ''
      const semester = typeof fm.semester === 'string' ? unquote(fm.semester) : ''

      if (type !== section.expectedType) {
        errors.push(`${relPath}: Verwacht type="${section.expectedType}", kreeg "${type || 'ontbreekt'}".`)
      }

      if (titel === '' || vak === '' || semester === '') {
        errors.push(`${relPath}: Verplichte velden ontbreken (titel, vak of semester).`)
      }

      if (semester !== '' && !VALID_SEMESTERS.has(semester)) {
        errors.push(`${relPath}: Ongeldig semester "${semester}" (moet SEM1, SEM2, SEM3 of SEM4 zijn).`)
      }
    }
  }

  assert.ok(checkedFiles > 0, 'Geen Markdown-bestanden gevonden in src/content/cheatsheets of src/content/werkwijzers.')
  assert.equal(
    errors.length,
    0,
    `Validatiefouten in cheat sheets of werkwijzers:\n${errors
      .map((err) => {
        return ` - ${err}`
      })
      .join('\n')}`
  )
})

test('Valideer gerelateerde_vakken tegen geldige vakcodes en bestaande vakmappen', () => {
  const existingCourseFolders = getExistingCourseFolders()
  const markdownFiles = walkMarkdownFiles(SRC_ROOT, { excludeIndex: false })
  const errors = []

  for (const file of markdownFiles) {
    const relPath = path.relative(process.cwd(), file)
    const raw = fs.readFileSync(file, 'utf8')
    const fm = parseFrontmatter(raw)

    if (fm === null || fm.gerelateerde_vakken === undefined) {
      continue
    }

    const relatedCourses = parseRelatedCourses(fm.gerelateerde_vakken)

    for (const course of relatedCourses) {
      const normalizedCourse = course.toUpperCase()

      if (!VALID_COURSE_CODES.has(normalizedCourse)) {
        errors.push(
          `${relPath}: Ongeldige vakcode "${course}" in gerelateerde_vakken.`
        )
        continue
      }

      if (!existingCourseFolders.has(normalizedCourse)) {
        errors.push(
          `${relPath}: Vakmap ontbreekt voor gerelateerd vak "${normalizedCourse}" in src/content/begrippen/ of src/content/errors/.`
        )
      }
    }
  }

  assert.equal(
    errors.length,
    0,
    `Ongeldige gerelateerde_vakken gevonden:\n${errors
      .map((err) => {
        return ` - ${err}`
      })
      .join('\n')}`
  )
})

test('Valideer dat alle interne Markdown-links in src/content/ naar bestaande bestanden verwijzen', () => {
  const markdownFiles = walkMarkdownFiles(CONTENT_ROOT, { excludeIndex: false })
  const deadLinks = []
  let checkedLinks = 0

  for (const file of markdownFiles) {
    const relPath = path.relative(process.cwd(), file)
    const raw = fs.readFileSync(file, 'utf8')
    const lines = raw.split(/\r?\n/)
    let insideCodeFence = false

    lines.forEach((line, index) => {
      if (line.trim().startsWith('```')) {
        insideCodeFence = !insideCodeFence
        return
      }

      if (insideCodeFence) {
        return
      }

      const lineWithoutInlineCode = line.replace(/`[^`]*`/g, '')
      const linkMatches = lineWithoutInlineCode.matchAll(/!?\[[^\]]*\]\(([^)]+)\)/g)

      for (const match of linkMatches) {
        if (match[0].startsWith('!')) {
          continue
        }

        const rawTarget = match[1].trim().split(/\s+/)[0]

        if (/^(https?:|mailto:|tel:|#)/i.test(rawTarget)) {
          continue
        }

        const candidates = resolveInternalLinkCandidates(file, rawTarget)

        if (candidates === null) {
          continue
        }

        checkedLinks++

        const exists = candidates.some((candidate) => {
          return fs.existsSync(candidate)
        })

        if (!exists) {
          deadLinks.push(`${relPath}:${index + 1} -> "${rawTarget}"`)
        }
      }
    })
  }

  assert.ok(checkedLinks > 0, 'Geen interne Markdown-links gevonden in src/content/.')
  assert.equal(
    deadLinks.length,
    0,
    `Dode interne links gevonden:\n${deadLinks
      .map((item) => {
        return ` - ${item}`
      })
      .join('\n')}`
  )
})

const EMOJI_PATTERN = /(\p{Emoji_Presentation}|\p{Extended_Pictographic}\uFE0F)/u
const SHIELDS_BADGE_PATTERN = /shields\.io/i

const TEMPLATE_PLACEHOLDERS = [
  'Korte, heldere definitie in mensentaal',
  'Leg helder en beknopt uit wat de oorzaak is',
  'Geef de concrete oplossing met een duidelijk contrast',
  'Leg kort uit hoe dit begrip terugkomt in andere vakken',
  'Titel van de Cheat Sheet',
  'Werkwijzer: Titel van de Gids'
]

const ALLOWED_HOGENT_EMAILS = new Set([
  'voornaam.naam@student.hogent.be',
  'lector@hogent.be'
])

const ALLOWED_WINDOWS_USER_PATH_PATTERN = /^C:\\Users\\(student|\.\.\.|<[^>]+>)$/i
const ALLOWED_MACOS_USER_PATH_PATTERN = /^\/Users\/(student|\.\.\.|<[^>]+>)$/i

test('Valideer dat bestanden in src/content/ geen emoji\'s of externe shields.io-badges bevatten', () => {
  const markdownFiles = walkMarkdownFiles(CONTENT_ROOT, { excludeIndex: false })
  const violations = []

  for (const file of markdownFiles) {
    const relPath = path.relative(process.cwd(), file)
    const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/)

    lines.forEach((line, index) => {
      const emojiMatch = line.match(EMOJI_PATTERN)
      if (emojiMatch !== null) {
        violations.push(`${relPath}:${index + 1}: Emoji gevonden ("${emojiMatch[0]}"). Gebruik tekstlabels in plaats van emoji's.`)
      }

      if (SHIELDS_BADGE_PATTERN.test(line)) {
        violations.push(`${relPath}:${index + 1}: Externe shields.io-badge gevonden. Metadata wordt automatisch via PageBadges getoond.`)
      }
    })
  }

  assert.equal(
    violations.length,
    0,
    `Stijlschendingen (emoji's of externe badges) gevonden:\n${violations
      .map((item) => {
        return ` - ${item}`
      })
      .join('\n')}`
  )
})

test('Valideer dat bestanden in src/content/ geen onbewerkte sjabloontekst uit CONTRIBUTING.md bevatten', () => {
  const markdownFiles = walkMarkdownFiles(CONTENT_ROOT, { excludeIndex: false })
  const violations = []

  for (const file of markdownFiles) {
    const relPath = path.relative(process.cwd(), file)
    const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/)

    lines.forEach((line, index) => {
      for (const placeholder of TEMPLATE_PLACEHOLDERS) {
        if (line.includes(placeholder)) {
          violations.push(`${relPath}:${index + 1}: Onbewerkte sjabloontekst gevonden ("${placeholder}").`)
        }
      }
    })
  }

  assert.equal(
    violations.length,
    0,
    `Onbewerkte sjabloontekst gevonden:\n${violations
      .map((item) => {
        return ` - ${item}`
      })
      .join('\n')}`
  )
})

test('Valideer dat bestanden in src/content/ geen gelekte lokale paden of echte HoGent e-mailadressen bevatten', () => {
  const markdownFiles = walkMarkdownFiles(CONTENT_ROOT, { excludeIndex: false })
  const violations = []

  for (const file of markdownFiles) {
    const relPath = path.relative(process.cwd(), file)
    const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/)

    lines.forEach((line, index) => {
      for (const match of line.matchAll(/[A-Za-z]:\\Users\\[^\\\s"'`<>|]+/gi)) {
        const matchedPath = match[0]
        if (!ALLOWED_WINDOWS_USER_PATH_PATTERN.test(matchedPath)) {
          violations.push(
            `${relPath}:${index + 1}: Lokaal Windows-gebruikerspad gevonden ("${matchedPath}"). Gebruik "C:\\Users\\student\\...".`
          )
        }
      }

      for (const match of line.matchAll(/(?:^|[\s"'`(])(\/Users\/[^/\s"'`<>|]+)/gi)) {
        const matchedPath = match[1]
        if (!ALLOWED_MACOS_USER_PATH_PATTERN.test(matchedPath)) {
          violations.push(
            `${relPath}:${index + 1}: Lokaal macOS-gebruikerspad gevonden ("${matchedPath}"). Gebruik "/Users/student/...".`
          )
        }
      }

      for (const match of line.matchAll(/[A-Za-z0-9._%+-]+@(?:student\.)?hogent\.be/gi)) {
        const email = match[0].toLowerCase()
        if (!ALLOWED_HOGENT_EMAILS.has(email)) {
          violations.push(
            `${relPath}:${index + 1}: Niet-standaard HoGent e-mailadres gevonden ("${match[0]}"). Gebruik "voornaam.naam@student.hogent.be" of "lector@hogent.be".`
          )
        }
      }
    })
  }

  assert.equal(
    violations.length,
    0,
    `Privacy- of padschendingen gevonden:\n${violations
      .map((item) => {
        return ` - ${item}`
      })
      .join('\n')}`
  )
})

test('Valideer dat C#- en TypeScript-generics (zoals List<T>, Task<T>, DbSet<T>, IEnumerable<T>, ActionResult<T>) tussen backticks staan', () => {
  const markdownFiles = walkMarkdownFiles(CONTENT_ROOT, { excludeIndex: false })
  const violations = []

  for (const file of markdownFiles) {
    const relPath = path.relative(process.cwd(), file)
    const raw = fs.readFileSync(file, 'utf8')
    const lines = raw.split(/\r?\n/)
    let lineIndex = 0

    // Sla YAML frontmatter bovenaan over (wordt niet als Vue-template geparst)
    if (lines[0]?.trim() === '---') {
      lineIndex = 1
      while (lineIndex < lines.length && lines[lineIndex].trim() !== '---') {
        lineIndex++
      }
      lineIndex++
    }

    let activeFenceChar = null
    let activeFenceLength = 0

    for (; lineIndex < lines.length; lineIndex++) {
      const line = lines[lineIndex]
      const fenceMatch = line.trim().match(/^(`{3,}|~{3,})/)

      if (fenceMatch !== null) {
        const marker = fenceMatch[1]
        if (activeFenceChar === null) {
          activeFenceChar = marker[0]
          activeFenceLength = marker.length
        } else if (marker[0] === activeFenceChar && marker.length >= activeFenceLength) {
          activeFenceChar = null
          activeFenceLength = 0
        }
        continue
      }

      if (activeFenceChar !== null) {
        continue
      }

      const lineWithoutInlineCode = line.replace(/(`+)(?:(?!\1).)*?\1/g, '')

      for (const match of lineWithoutInlineCode.matchAll(/\b[A-Z][A-Za-z0-9_]*<[A-Za-z0-9_,\s?<>]+>/g)) {
        violations.push(
          `${relPath}:${lineIndex + 1}: Ongeescaped generiek type "${match[0]}" gevonden. Plaats generics tussen backticks (\`${match[0]}\`).`
        )
      }
    }
  }

  assert.equal(
    violations.length,
    0,
    `Ongeescapete generics gevonden (risico op Vue-templatefouten):\n${violations
      .map((item) => {
        return ` - ${item}`
      })
      .join('\n')}`
  )
})
