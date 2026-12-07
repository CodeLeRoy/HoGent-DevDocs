# C4 Architectuur, Content-Model & Ontwerpkeuzes

![Architectuur](https://img.shields.io/badge/C4-Model-004b87?style=flat-square) ![VitePress](https://img.shields.io/badge/VitePress-v1.6.4-000000?style=flat-square) ![GitHub Pages](https://img.shields.io/badge/Hosting-GitHub%20Pages-181717?style=flat-square&logo=github&logoColor=white) ![Zero-DB](https://img.shields.io/badge/Storage-Markdown%20%26%20YAML-e6007e?style=flat-square)

*Architecturale ontwerpkeuzes (ADR's), C4-modellen (Context, Container, Component), het actuele frontmatter- en mappenmodel en de CI/CD-publicatieflow van **HoGent DevDocs**.*

---

## 1. Architecturale Ontwerpkeuzes (ADR's)

| Nr. | Onderwerp | Ontwerpbeslissing & Motivatie |
| :--- | :--- | :--- |
| **A1** | **Zero-DB Docs-as-Code op GitHub Pages** | **Beslissing:** Er wordt bewust géén relationele of NoSQL-database en geen aparte backend-server gebruikt. De Git-repository (`src/content/**/*.md` met gestructureerde YAML frontmatter) fungeert als *Single Source of Truth*, statisch gehost op **GitHub Pages** onder `base: '/HoGent-DevDocs/'`.<br>**Motivatie:** Elimineert hostingkosten, database-onderhoud, downtime en security-risico's (geen secrets of connection strings). Sluit direct aan bij de Git- en Docs-as-Code-leerdoelen van `DW1`, `DW2` en `CLOUD`. |
| **A2** | **VitePress v1.6.4 SSG, Build-Time Data Loaders & Lokale MiniSearch** | **Beslissing:** De site draait op **VitePress v1.6.4** (`"type": "module"` in `package.json`, configuratie in `src/.vitepress/config.mts`). Tijdens build-time bouwen `begrippen.data.ts` en `errors.data.ts` (via `createContentLoader` en `src/.vitepress/theme/catalogLoader.ts`) de A-Z overzichtstabellen op, terwijl de zijbalk dynamisch vanaf het bestandssysteem wordt gescand en MiniSearch (`provider: 'local'`) client-side zoeken (`Ctrl + K`) verzorgt.<br>**Motivatie:** Geen handmatige indexen of hardcoded zijbalken meer; elk nieuw `.md`-bestand in een vakmap verschijnt automatisch in de zijbalk, de A-Z tabel én de zoekindex. |
| **A3** | **Geautomatiseerde Frontmatter-, Cross-Reference- & Dead-Link-Tests in CI** | **Beslissing:** Omdat er geen database-engine is die constraints afdwingt, draait `tests/content.test.js` via `node --test` drie geautomatiseerde testsuites: (1) verplichte YAML frontmatter (`type`, `slug`, `titel`, `vak`, `semester`) en overeenkomst tussen `vak` en vak-submap, (2) validatie van `gerelateerde_vakken` tegen de 12 geldige vakcodes met bestaande vakmappen, en (3) dead-link detectie voor alle interne Markdown-links in `src/content/**/*.md`.<br>**Motivatie:** Garandeert referentiële integriteit over alle 500+ artikelen zonder externe dependencies. |
| **A4** | **Strikte Scheiding tussen `docs/` en `src/content/`** | **Beslissing:** Project- en governance-documentatie leeft in `docs/` (inclusief `docs/werkwijzers/`), terwijl de publieke kennisbank-content in `src/content/` staat (`begrippen/`, `errors/`, `cross-course/`, `starter-kits/`).<br>**Motivatie:** Houdt interne architectuurdocumentatie gescheiden van de studentgerichte leerstof in één enkele repository. |
| **A5** | **HOGENT-Huisstijl & Herbruikbare Vue 3 UI-Componenten** | **Beslissing:** Het standaard VitePress-thema wordt uitgebreid in `src/.vitepress/theme/index.ts` met `custom.css` (HOGENT zwart-wit contrast + accentkleuren voor light/dark mode), aangepaste `DEVDOCS / HOGENT` SVG-logo's (`src/public/logo-pos.svg`, `logo-neg.svg`, `favicon.svg`), `CatalogTable.vue` (live tellers, semester-pills, vak-badges, A-Z balk, zoekveld en `?vak=`/`?semester=` query-sync) en `PageBadges.vue` (automatische metadata-badges via de `doc-before` layout-slot).<br>**Motivatie:** Biedt een herkenbare, toegankelijke HoGent-ervaring met klikbare kruisverwijzingen tussen begrippen, errors en vakoverzichten. |
| **A6** | **Laagdrempelige Governance via GitHub Templates & `CODEOWNERS`** | **Beslissing:** Bijdragen verlopen via gestructureerde GitHub Issue Forms (`.github/ISSUE_TEMPLATE/nieuwe-error.yml`, `nieuw-begrip.yml`), een beknopte PR-checklist (`.github/PULL_REQUEST_TEMPLATE.md`) en automatische review-toewijzing via `.github/CODEOWNERS` (`* @CodeLeRoy`). Enkel twee workflows blijven actief: `docs-ci.yml` en `deploy-pages.yml`.<br>**Motivatie:** Medestudenten en lectoren kunnen foutloos nieuwe begrippen of errors aanleveren, terwijl CI elke PR automatisch keurt vóór merge. |

---

## 2. Level 1: System Context Diagram (C4)

Het System Context Diagram toont **HoGent DevDocs** in relatie tot de actoren en het GitHub-ecosysteem.

```mermaid
flowchart TD
    Student(("Student\n(AJ1 & AJ2)"))
    Contributor(("Student-Contributor /\nPeer-Tutor"))
    Lector(("Lector /\nCode Owner"))

    DevDocs["HoGent DevDocs Kennisbank\n(VitePress v1.6.4 Docs-as-Code Platform)\nBegrippen A-Z, Errors Eerste Hulp,\nCross-Course Rosetta Stone & Starter-Kits"]

    GitHub["GitHub Platform\n(Git Repo, Issue Forms, CODEOWNERS,\nActions CI/CD & GitHub Pages)"]

    DevEnv["Lokale Ontwikkelomgeving Student\n(VS Code / Visual Studio, .NET, PostgreSQL,\nDocker, React/Vite & Git)"]

    Student -- "Raadpleegt A-Z overzichten, Ctrl+K zoekfunctie,\nCross-Course gidsen & Starter-Kits (HTTPS)" --> DevDocs
    Contributor -- "Meldt errors/begrippen via Issue Forms &\ndient Markdown-content in via Pull Requests" --> GitHub
    Lector -- "Reviewt via CODEOWNERS & merget\ngevalideerde PR's naar main" --> GitHub
    Lector -- "Raadpleegt & verifieert gepubliceerde\nleerstof via HTTPS" --> DevDocs

    GitHub -- "Draait docs-ci.yml (npm test + build) &\ndeployt via deploy-pages.yml naar Pages" --> DevDocs
    DevDocs -- "Levert Starter-Kits, .gitignore, docker-compose\nen foutoplossingen voor" --> DevEnv
```

---

## 3. Level 2: Container Diagram (C4)

De architectuur bestaat uit twee omgevingen: de **GitHub Actions CI/CD-pipeline** (build- & validatietijd) en de **Client Browser** (volledig statisch en client-side bij runtime).

```mermaid
flowchart LR
    Student(("Student /\nLector"))
    Contributor(("Contributor /\nCode Owner"))

    subgraph "GitHub Cloud Pipeline (CI/CD & Hosting)"
        GitRepo[("Git Repository\n(src/content/**, src/.vitepress/**,\nsrc/public/**, tests/**, docs/**, .github/**)")]
        DocsCI["docs-ci.yml (Docs & Schema CI)\n(Node.js 22 Runner)\nDraait npm test (frontmatter, vakcodes,\ndead links) en npm run docs:build"]
        DeployPages["deploy-pages.yml\n(Deploy Docs to GitHub Pages)\nBouwt VitePress SSG bundel en publiceert\nsrc/.vitepress/dist naar GitHub Pages"]
        GHPages["GitHub Pages CDN\n(Statische HTTPS Hosting)\nServeert /HoGent-DevDocs/ HTML,\nVue-chunks, SVG-logo's en MiniSearch-index"]
    end

    subgraph "Client Browser (Runtime — Zero-DB)"
        SPA["VitePress / Vue 3 SPA\n(HOGENT Custom Theme)\nCatalogTable.vue, PageBadges.vue,\ndynamische zijbalk & dark/light mode"]
        MiniSearch[("In-Memory MiniSearch Index\n(Client-side Full-Text Search)\nFuzzy zoeken via Ctrl+K")]
        LocalState[("Browser LocalStorage\n(Client State)\nBewaart light/dark thema-voorkeur")]
    end

    Contributor -- "Push / Pull Request / Issue Forms" --> GitRepo
    GitRepo -- "Triggert bij PR & Push op main" --> DocsCI
    GitRepo -- "Triggert bij Push op main" --> DeployPages
    DeployPages -- "Publiceert dist/ artefact" --> GHPages

    Student -- "Bezoekt kennisbank & filtert/zoekt" --> SPA
    GHPages -- "Serveert pre-rendered HTML & assets (HTTPS)" --> SPA
    SPA <--> MiniSearch
    SPA <--> LocalState
```

---

## 4. Level 3: Componenten & Actueel Content-Model

### 4.1 Level 3: Component Diagram (`src/`, `tests/` & `.github/`)

```mermaid
flowchart TD
    subgraph "VitePress Core, Theme & Assets (src/.vitepress/ & src/public/)"
        Config["config.mts\n(Dynamische Sidebar-generator)\nScant vakmappen & frontmatter per semester;\nconfigureert base, nav, logo's, favicon & MiniSearch"]
        ThemeIndex["theme/index.ts & custom.css\n(HOGENT Huisstijl)\nRegistreert CatalogTable globaal,\ninjecteert PageBadges in doc-before slot"]
        CatalogLoader["theme/catalogLoader.ts\n(Gedeelde Loader Helper)\nNormaliseert titel, vak, semester, url,\nsamenvatting, tags en foutcode"]
        CatalogTable["theme/components/CatalogTable.vue\n(Interactieve A-Z Tabel)\nLive tellers, semester-pills, vak-badges,\nA-Z balk, zoekveld & ?vak=/?semester= sync"]
        PageBadges["theme/components/PageBadges.vue\n(Automatische Paginabadges)\nCategorie, semester, vakcode &\nklikbare gerelateerde_vakken badges"]
        PublicAssets["src/public/\n(logo-pos.svg, logo-neg.svg, favicon.svg)"]
    end

    subgraph "Kennisbank Content Pijlers (src/content/)"
        Begrippen["begrippen/<vakcode>/*.md\n+ begrippen.data.ts + index.md\n(411 begrippen over SEM1-SEM3, SEM4 klaar)"]
        Errors["errors/<vakcode>/*.md\n+ errors.data.ts + index.md\n(98 errors over SEM1-SEM3, SEM4 klaar)"]
        CrossCourse["cross-course/*.md\n(Overzicht & Huisstijl, Rosetta Stone C#/SQL/TS,\nERD vs. UML & EF Core, Request-Response)"]
        StarterKits["starter-kits/*.md\n(Overzicht + Git checklist,\nSEM1, SEM2 en SEM3 Starter-Kits)"]
    end

    subgraph "Kwaliteitsborging & Governance (tests/ & .github/)"
        ContentTests["tests/content.test.js\n(Node.js Test Runner)\n1. Frontmatter & vak-submappen\n2. gerelateerde_vakken codes & mappen\n3. Interne dead-link validatie"]
        Governance[".github/\n(docs-ci.yml, deploy-pages.yml,\nCODEOWNERS, Issue Forms & PR Template)"]
    end

    Config --> Begrippen
    Config --> Errors
    Config --> CrossCourse
    Config --> StarterKits
    Config --> PublicAssets

    ThemeIndex --> CatalogTable
    ThemeIndex --> PageBadges
    Begrippen --> CatalogLoader
    Errors --> CatalogLoader
    CatalogTable --> Begrippen
    CatalogTable --> Errors
    PageBadges --> Begrippen
    PageBadges --> Errors

    ContentTests -- "Valideert frontmatter, vakcodes & links in" --> Begrippen
    ContentTests -- "Valideert frontmatter, vakcodes & links in" --> Errors
    ContentTests -- "Valideert interne links in" --> CrossCourse
    ContentTests -- "Valideert interne links in" --> StarterKits
    Governance -- "Voert uit in CI" --> ContentTests
```

### 4.2 Actuele Mappen- & Semesterindeling

| Academiejaar | Semester | Vakcodes & Submappen (`src/content/{begrippen,errors}/<vak>/`) | Status |
| :--- | :--- | :--- | :--- |
| **AJ1** | **Semester 1 (`SEM1`)** | `PRGB` (`prgb/`), `DW1` (`dw1/`), `DB` (`db/`), `SO1` (`so1/`), `WEB1` (`web1/`) | Actief (standaard uitgeklapt in zijbalk) |
| **AJ1** | **Semester 2 (`SEM2`)** | `PRG1` (`prg1/`), `DW2` (`dw2/`), `SO2` (`so2/`), `WEB2` (`web2/`) | Actief (inklapbaar in zijbalk) |
| **AJ2** | **Semester 3 (`SEM3`)** | `PRG2` (`prg2/`), `WEB3` (`web3/`), `CLOUD` (`cloud/`) | Actief (inklapbaar in zijbalk) |
| **AJ2** | **Semester 4 (`SEM4`)** | *(Voorbereid: toont placeholder tot eerste `SEM4`-vakmap wordt toegevoegd)* | Voorbereid |

Aanvullende pijlers onder `src/content/`:
- **`src/content/cross-course/`:** `index.md`, `rosetta-stone-csharp-sql-ts.md`, `erd-vs-uml-en-orm.md`, `request-response-architectuur.md`.
- **`src/content/starter-kits/`:** `index.md`, `sem1-starter-kit.md`, `sem2-starter-kit.md`, `sem3-starter-kit.md`.

### 4.3 Content- & Frontmatter-Model (ERD)

```mermaid
erDiagram
    SEMESTER ||--o{ OPLEIDINGSVAK : "bevat (1:N)"
    OPLEIDINGSVAK ||--o{ BEGRIP_DOCUMENT : "hoofdvak (vak)"
    OPLEIDINGSVAK ||--o{ ERROR_DOCUMENT : "hoofdvak (vak)"
    OPLEIDINGSVAK }o--o{ BEGRIP_DOCUMENT : "gerelateerde_vakken[]"
    ERROR_DOCUMENT }o--o{ BEGRIP_DOCUMENT : "gerelateerde_begrippen[]"
    STARTER_KIT_GUIDE }o--o{ ERROR_DOCUMENT : "linkt_opstartfouten"
    CROSS_COURSE_GUIDE }o--o{ BEGRIP_DOCUMENT : "verwijst_naar"

    SEMESTER {
        string code PK "SEM1 | SEM2 | SEM3 | SEM4"
        string label "Semester 1 t.e.m. Semester 4"
        int academiejaar "1 (AJ1) of 2 (AJ2)"
    }

    OPLEIDINGSVAK {
        string vakcode PK "PRGB | DW1 | DB | SO1 | WEB1 | PRG1 | DW2 | SO2 | WEB2 | PRG2 | WEB3 | CLOUD"
        string submap "Lowercase mapnaam onder begrippen/ en errors/"
        string semester_code FK "Verwijst naar SEMESTER.code"
    }

    BEGRIP_DOCUMENT {
        string slug PK "Bestandsnaam zonder .md (bv. database-index)"
        string type "begrip"
        string titel "Weergavetitel in zijbalk en CatalogTable"
        string vak FK "Geldige vakcode gelijk aan submap"
        string semester FK "SEM1 | SEM2 | SEM3 | SEM4"
        string_array gerelateerde_vakken FK "Geldige vakcodes (gevalideerd in CI)"
        string_array tags "Zoektermen voor CatalogTable en MiniSearch"
    }

    ERROR_DOCUMENT {
        string slug PK "Bestandsnaam zonder .md (bv. prgb-null-reference)"
        string type "error"
        string titel "Herkenbare fouttitel"
        string foutcode "Compiler-, runtime-, SQL- of HTTP-code"
        string vak FK "Geldige vakcode gelijk aan submap"
        string semester FK "SEM1 | SEM2 | SEM3 | SEM4"
        string_array gerelateerde_begrippen "Slugs van gerelateerde begrippen"
        string_array tags "Zoektermen voor CatalogTable en MiniSearch"
    }

    CROSS_COURSE_GUIDE {
        string slug PK "index | rosetta-stone-csharp-sql-ts | erd-vs-uml-en-orm | request-response-architectuur"
        string title "Titel van de vakoverschrijdende gids"
        string description "Korte samenvatting voor SEO en metadata"
    }

    STARTER_KIT_GUIDE {
        string slug PK "index | sem1-starter-kit | sem2-starter-kit | sem3-starter-kit"
        string title "Titel van de Semester Starter-Kit"
        string description "Korte samenvatting van tooling en structuur"
    }
```

---

## 5. Sequentiediagram: Docs-as-Code Bijdrage- en Publicatieflow

```mermaid
sequenceDiagram
    autonumber
    actor Contributor as Student-Contributor / Lector
    participant Repo as GitHub Repository (HoGent-DevDocs)
    participant CI as GitHub Actions (docs-ci.yml)
    actor Owner as Code Owner (@CodeLeRoy)
    participant Deploy as GitHub Actions (deploy-pages.yml)
    participant Pages as GitHub Pages (/HoGent-DevDocs/)
    actor Student as Student (AJ1 & AJ2)

    Contributor->>Repo: Dient nieuw begrip/error in via Issue Form of Pull Request
    Repo->>Owner: Wijst automatisch review toe via .github/CODEOWNERS
    Repo->>CI: Triggert Docs & Schema CI (Node 22)

    CI->>CI: Draait "npm test" (frontmatter, vakmappen, gerelateerde_vakken & dead links)
    CI->>CI: Draait "npm run docs:build" (VitePress v1.6.4 + Data Loaders + Vue SFC's)

    alt Validatie- of buildfout gevonden
        CI-->>Repo: Rapporteert exact bestand/regelnummer & blokkeert merge
        Contributor->>Repo: Corrigeert frontmatter, vakcode of link en pusht fix
        Repo->>CI: Herstart CI-validatie
    end

    CI-->>Repo: Alle checks groen (Tests OK, Build OK)
    Owner->>Repo: Keurt inhoudelijk goed en merget PR naar main

    Repo->>Deploy: Triggert Deploy Docs to GitHub Pages
    Deploy->>Deploy: Bouwt statische bundel, CatalogTable-data & MiniSearch-index
    Deploy->>Pages: Publiceert src/.vitepress/dist naar GitHub Pages CDN

    Student->>Pages: Opent HoGent DevDocs, filtert via CatalogTable of zoekt met Ctrl + K
    Pages-->>Student: Serveert direct het nieuwe artikel met automatische PageBadges
```
