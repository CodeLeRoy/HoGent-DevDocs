# C4 Architectuur, Content-Model & Ontwerpkeuzes

![Architectuur](https://img.shields.io/badge/C4-Model-0082C8?style=flat-square) ![GitHub Pages](https://img.shields.io/badge/Hosting-GitHub%20Pages-181717?style=flat-square&logo=github&logoColor=white) ![Zero-DB](https://img.shields.io/badge/Storage-Markdown%20%26%20YAML-2ea44f?style=flat-square)

*Architecturale ontwerpkeuzes (ADR's), C4-modellen (Context, Container, Component), het frontmatter-schemamodel en de publicatieflow — Kerndoel: Schaalbare Docs-as-Code structuur*

---

## 1. Architecturale Ontwerpkeuzes (ADR's)

| Nr. | Onderwerp | Ontwerpbeslissing & Motivatie |
| :--- | :--- | :--- |
| **A1** | **Zero-DB Docs-as-Code op GitHub Pages** | **Beslissing:** Er wordt bewust géén relationele of NoSQL-database (geen PostgreSQL, SQL Server of Cosmos DB) en geen aparte backend-server gebruikt. De Git-repository (`src/content/**/*.md` met gestructureerde YAML frontmatter) fungeert als *Single Source of Truth*, statisch gehost op **GitHub Pages**.<br>**Motivatie:** Elimineert hostingkosten, database-onderhoud, downtime en security-risico's (geen secrets of connection strings nodig). Bovendien sluit werken met Markdown en Git naadloos aan bij de leerdoelen van `DW1` en `DW2`. |
| **A2** | **VitePress Static Site Generation (SSG) & Lokale MiniSearch-Index** | **Beslissing:** De applicatie wordt gebouwd met **VitePress** (`src/.vitepress/config.mts`), dat tijdens build-time statische HTML genereert voor snelle eerste laadtijden en in de browser hydrateert tot een Vue 3 SPA met een lokale **MiniSearch**-zoekindex (`provider: 'local'`).<br>**Motivatie:** Studenten kunnen via `Ctrl + K` binnen milliseconden fuzzy-zoeken in alle begrippen (`src/content/begrippen/`) en foutmeldingen (`src/content/errors/`) zonder externe zoekservice (zoals Algolia) of netwerkronde naar een API. |
| **A3** | **JSON-Schema Validatie in CI ter Vervanging van SQL-Constraints** | **Beslissing:** Omdat er geen database-engine is die `NOT NULL`-, `CHECK`- of `FOREIGN KEY`-constraints afdwingt, worden alle Markdown-bestanden tijdens CI-runs gevalideerd tegen strikte JSON-schema's (`src/schemas/begrip.schema.json` en `src/schemas/error.schema.json`) via de ingebouwde Node.js testrunner (`node --test tests/**/*.test.js`).<br>**Motivatie:** Garandeert dat elk artikel verplichte metadata bevat (`title`, `slug`, `summary`, `semester`) en uitsluitend verwijst naar geldige HoGent-vakcodes (`PRGB`, `DW1`, `DB`, `SO1`, `WEB1`, `PG1`, `PG2`, `DW2`, `SO2`, `WEB2`, `WEB3`, `CLOUD`, `WPP`) en bestaande interne links. |
| **A4** | **Strikte Scheiding tussen `docs/` en `src/content/`** | **Beslissing:** De repository hanteert een strikte scheiding tussen **meta-documentatie** in `docs/` (inclusief `docs/werkwijzers/` voor Git/PR-afspraken, naamgevingsconventies en C4-architectuur) en **publieke kennisbank-content** in `src/content/` (`begrippen/`, `cross-course/`, `errors/`, `starter-kits/`).<br>**Motivatie:** Voorkomt dat interne projectarchitectuur en contributierichtlijnen vermengd raken met de leerstof voor studenten, terwijl beide toch in dezelfde versiebeheerde repository leven. |
| **A5** | **Laagdrempelige PR-Governance & 1-Klik Lector-Merge** | **Beslissing:** Nieuwe artikels en correcties verlopen uitsluitend via GitHub Pull Requests op basis van vaste Markdown-sjablonen. Branch protection vereist een groene GitHub Actions statuscheck (`npm test` + `npm run docs:build`) vóór een lector kan mergen.<br>**Motivatie:** Peer-tutors en studenten kunnen veilig bijdragen leveren, terwijl vakverantwoordelijken geen tijd verliezen aan opmaak- of syntaxcontroles en met één klik inhoudelijk kunnen goedkeuren en publiceren. |
| **A6** | **Vakoverschrijdende Standaardisatie & Starter-Kit Integratie** | **Beslissing:** Cross-course afspraken (`src/content/cross-course/` met Rosetta Stone, `.editorconfig` en ERD vs. UML cheatsheets) en handleidingen voor de **HoGent Starter-Kits** (`src/content/starter-kits/` voor `AJ1-S1`, `AJ1-S2` en `AJ2`) vormen een integraal onderdeel van de kennisbank.<br>**Motivatie:** Slaat een directe brug tussen theorie (begrippen & modellering in `DB`/`SO1`/`SO2`) en de concrete starter-projecten en IDE-configuraties die studenten dagelijks gebruiken in hun labo's en het Werkplekproject (`WPP`). |

---

## 2. Level 1: System Context Diagram (C4)

Het System Context Diagram toont **HoGent DevDocs** als centraal kennisplatform in relatie tot de drie menselijke actorrollen en de omringende GitHub- en HoGent Starter-Kit ecosystemen.

```mermaid
flowchart TD
    Student(("Student\n(AJ1 & AJ2)"))
    Contributor(("Student-Contributor /\nPeer-Tutor"))
    Lector(("Lector /\nVakverantwoordelijke"))

    DevDocs["HoGent DevDocs Kennisbank\n[VitePress Docs-as-Code Platform]\nCentrale kennisbank voor begrippen (A-Z),\nfoutmeldingen, cross-course conventies en starter-kits"]

    GitHub["GitHub Platform\n[Extern Systeem: Git Repo, Actions CI/CD & GitHub Pages]\nBroncodebeheer, geautomatiseerde schema-/linkvalidatie\nen statische webhosting"]

    StarterKits["HoGent Starter-Kits & Chrome Extensions\n[Extern Ecosysteem: AJ1-S1, AJ1-S2, AJ2 & .editorconfig]\nStandaard projecttemplates, linters en browser-snelkoppelingen\nvoor het Graduaat Programmeren"]

    Student -- "Zoekt begrippen, errors (Ctrl+K),\ncross-course tabellen & gidsen via HTTPS" --> DevDocs
    Contributor -- "Dient nieuwe/verbeterde Markdown-\ncontent in via Pull Requests" --> GitHub
    Lector -- "Beheert cross-course standaarden &\nmerget gevalideerde PR's met 1 klik" --> GitHub
    Lector -- "Raadpleegt & verifieert gepubliceerde\nleerstof via HTTPS" --> DevDocs

    GitHub -- "Valideert frontmatter-schema's, bouwt\nVitePress bundle & host statisch" --> DevDocs
    DevDocs -- "Documenteert setup, .editorconfig &\nfoutoplossingen voor" --> StarterKits
    StarterKits -- "Verwijst bij foutmeldingen &\nconventies rechtstreeks naar" --> DevDocs
```

---

## 3. Level 2: Container Diagram (C4)

Het Container Diagram splitst de architectuur op in twee samenwerkende omgevingen: de **GitHub Cloud Pipeline** (build- en validatietijd) en de **Client Browser** van de student of lector (runtime, volledig client-side zonder database-server).

```mermaid
flowchart LR
    Student(("Student /\nLector"))
    Contributor(("Contributor /\nLector"))

    subgraph "GitHub Cloud Pipeline (Build & Validatie)"
        GitRepo[("Git Repository\n[Markdown, YAML Frontmatter,\nJSON-Schema's & Docs]\nsrc/content/**, src/schemas/**,\ndocs/**, tests/**")]
        CIValidate["GitHub Actions CI Runner\n[Node.js Test Runner]\nVoert node --test tests/**/*.test.js uit\nvoor schema- en dode-link-validatie"]
        VitePressBuild["VitePress SSG Builder\n[Node.js / VitePress 1.5]\nCompileert Markdown naar statische HTML,\nVue-bundles en MiniSearch-index"]
        GHPages["GitHub Pages CDN\n[Statische Webhosting]\nServeert pre-rendered HTML, JS/CSS chunks\nen zoekindex over HTTPS"]
    end

    subgraph "Client Browser (Runtime — Zero-DB)"
        SPA["VitePress / Vue 3 SPA Shell\n[Client-side Web App]\nHydrateert pagina's, verzorgt A-Z en\nvakcode-filtering zonder paginaherlaad"]
        MiniSearch[("In-Memory MiniSearch Index\n[Client-side Full-Text Search]\nRazendsnel fuzzy zoeken via Ctrl+K\nin begrippen, errors en gidsen")]
        LocalState[("Browser LocalStorage\n[Client State]\nBewaart Dark/Light thema-voorkeur\nen laatst gekozen vakcode-filter")]
    end

    Contributor -- "Git Push / Pull Request\n(HTTPS / SSH)" --> GitRepo
    GitRepo -- "Triggert bij PR & Push op main" --> CIValidate
    CIValidate -- "Bij groene tests:\nstart productie-build" --> VitePressBuild
    VitePressBuild -- "Publiceert dist/ artefact" --> GHPages

    Student -- "Bezoekt kennisbank & zoekt (Ctrl+K)" --> SPA
    GHPages -- "Levert statische HTML, Vue assets\n& JSON zoekindex (HTTPS)" --> SPA
    SPA <--> MiniSearch
    SPA <--> LocalState
```

---

## 4. Level 3: Componenten & Schemamodel

### 4.1 Level 3: Component Diagram (`src/` & `tests/`)

Onderstaand diagram toont de interne opbouw van de VitePress-applicatie (`src/`), de vier content-pijlers (`src/content/`), de JSON-schema's (`src/schemas/`), de architectuur- en werkwijzerdocumentatie (`docs/`) en de geautomatiseerde validatiesuite (`tests/`).

```mermaid
flowchart TD
    subgraph "VitePress Core & UI Componenten (src/.vitepress/)"
        Config["config.mts\n[VitePress Configuratie]\nNavigatie, nl-BE taalinstelling,\nlokale MiniSearch-provider"]
        CourseFilter["CourseFilter & AlphaBar\n[Vue 3 Filtercomponenten]\nInteractieve filtering op vakcode\n(PRGB..WPP) en beginletter (A-Z)"]
        ContentLayout["Artikel & Cheatsheet Layouts\n[VitePress / Vue 3 Theme]\nWeergave van vakbadges, Mermaid-\ndiagrammen en codeblokken"]
    end

    subgraph "Kennisbank Content Pijlers (src/content/)"
        Begrippen["src/content/begrippen/*.md\n[Jargon Buster A-Z]\nSemester 1 & 2 begrippen in mensentaal"]
        CrossCourse["src/content/cross-course/*.md\n[Cross-Course Standaarden]\nRosetta Stone, .editorconfig &\nERD vs. UML cheatsheet"]
        Errors["src/content/errors/*.md\n[Eerste Hulp bij Rode Tekst]\nTop foutmeldingen met oorzaak & fix"]
        StarterKitsContent["src/content/starter-kits/*.md\n[Starter-Kit Handleidingen]\nInstallatie- en gebruiksgidsen\nvoor AJ1-S1, AJ1-S2 en AJ2"]
    end

    subgraph "JSON-Schema's (src/schemas/)"
        BegripSchema["begrip.schema.json\n[JSON Schema Draft-07]\nDwingt title, slug, courses[],\nsemester en summary af"]
        ErrorSchema["error.schema.json\n[JSON Schema Draft-07]\nDwingt title, error_code, environment,\ncourses[], cause en fix_summary af"]
    end

    subgraph "Kwaliteitsborging & Projectdocs (tests/ & docs/)"
        SchemaTest["tests/schema-validation.test.js\n[Node.js Test Runner]\nValideert YAML frontmatter tegen\nJSON-schema's en vakcode-enums"]
        LinkTest["tests/dead-links.test.js\n[Node.js Test Runner]\nControleert alle interne Markdown-links\nen kruisverwijzingen"]
        ProjectDocs["docs/ & docs/werkwijzers/\n[Meta-Documentatie]\nC4-architectuur, Use Cases, Git-flow\nen naamgevingsconventies"]
    end

    Config --> CourseFilter
    Config --> ContentLayout
    CourseFilter --> Begrippen
    CourseFilter --> Errors
    ContentLayout --> Begrippen
    ContentLayout --> CrossCourse
    ContentLayout --> Errors
    ContentLayout --> StarterKitsContent

    SchemaTest -- "Valideert frontmatter van" --> Begrippen
    SchemaTest -- "Valideert frontmatter van" --> Errors
    SchemaTest -- "Toetst aan regels in" --> BegripSchema
    SchemaTest -- "Toetst aan regels in" --> ErrorSchema

    LinkTest -- "Controleert interne links in" --> Begrippen
    LinkTest -- "Controleert interne links in" --> CrossCourse
    LinkTest -- "Controleert interne links in" --> Errors
    LinkTest -- "Controleert interne links in" --> StarterKitsContent
    LinkTest -- "Controleert verwijzingen in" --> ProjectDocs
```

### 4.2 Content- & Frontmatter-Schemamodel (ERD)

Hoewel HoGent DevDocs een **Zero-DB** architectuur hanteert, vormen de Markdown-bestanden met hun YAML frontmatter een strikt getypeerd, relationeel graafmodel. De JSON-schema's in `src/schemas/` en de link-tests in `tests/` bewaken de referentiële integriteit tussen de opleidingsonderdelen (`OPLEIDINGSVAK`) en de vier documenttypes via unieke `slug`-identificatoren en vakcode-lijsten (`courses`).

```mermaid
erDiagram
    OPLEIDINGSVAK }o--o{ BEGRIP_DOCUMENT : "wordt_behandeld_in (courses[])"
    OPLEIDINGSVAK }o--o{ ERROR_DOCUMENT : "treedt_op_in (courses[])"
    OPLEIDINGSVAK }o--o{ CROSS_COURSE_DOCUMENT : "vergelijkt_conventies_van (courses[])"
    OPLEIDINGSVAK }o--|| STARTER_KIT_GUIDE : "ondersteund_door (traject)"
    BEGRIP_DOCUMENT }o--o{ BEGRIP_DOCUMENT : "verwijst_naar (related_terms[])"
    ERROR_DOCUMENT }o--o{ BEGRIP_DOCUMENT : "verklaard_door (related_terms[])"
    STARTER_KIT_GUIDE ||--o{ ERROR_DOCUMENT : "lost_setup_fout_op (troubleshooting_links[])"

    OPLEIDINGSVAK {
        string vakcode PK "Enum: PRGB | DW1 | DB | SO1 | WEB1 | PG1 | PG2 | DW2 | SO2 | WEB2 | WEB3 | CLOUD | WPP"
        string naam "Volledige naam van het opleidingsonderdeel"
        int academiejaar "1 of 2 (AJ1 of AJ2)"
        int semester "1, 2, 3 of 4"
    }

    BEGRIP_DOCUMENT {
        string slug PK "Unieke URL-slug in src/content/begrippen/ (bv. foreign-key)"
        string title "Naam van het begrip (verplicht via begrip.schema.json)"
        string letter "Alfabetische indexletter A-Z"
        string_array courses FK "Lijst van geldige vakcodes (minItems: 1)"
        int semester "Introductiesemester (1 of 2)"
        string summary "Korte definitie in mensentaal (max 200 tekens)"
        string_array aliases "Optionele synoniemen voor MiniSearch (bv. Vreemde Sleutel)"
        string_array related_terms FK "Slugs van gerelateerde begrippen"
    }

    ERROR_DOCUMENT {
        string slug PK "Unieke URL-slug in src/content/errors/ (bv. nullreferenceexception)"
        string title "Herkenbare fouttitel (verplicht via error.schema.json)"
        string error_code "Compiler- of runtime-code (bv. CS0103, EADDRINUSE, 404)"
        string environment "Omgeving: CSharp | JavaScript | TypeScript | SQL | Git | Docker"
        string_array courses FK "Vakcodes waarin deze fout frequent voorkomt"
        string cause_summary "Korte uitleg van de oorzaak in mensentaal"
        string fix_summary "Korte samenvatting van de oplossing"
        string_array related_terms FK "Slugs naar relevante begrippen in src/content/begrippen/"
    }

    CROSS_COURSE_DOCUMENT {
        string slug PK "Unieke URL-slug in src/content/cross-course/ (bv. erd-vs-uml)"
        string title "Titel van de vergelijking of standaard (bv. Rosetta Stone)"
        string category "RosettaStone | NamingConventions | DiagramCheatsheet"
        string_array courses FK "Betrokken vakcodes (bv. DB, SO1, SO2, PRGB, PG1)"
        boolean uses_editorconfig "Geeft aan of het document gekoppeld is aan .editorconfig"
    }

    STARTER_KIT_GUIDE {
        string slug PK "Unieke URL-slug in src/content/starter-kits/ (aj1-s1 | aj1-s2 | aj2)"
        string title "Naam van de Starter-Kit (bv. HoGent Starter-Kit AJ1-S1)"
        string target_trajectory "Doelgroep: AJ1-S1 | AJ1-S2 | AJ2"
        string_array courses FK "Ondersteunde vakcodes binnen dit semester/jaar"
        string repo_template_url "GitHub URL naar de betreffende HoGent Starter-Kit repository"
    }
```

---

## 5. Sequentiediagram: Docs-as-Code Bijdrage- en Publicatieflow

Onderstaand sequentiediagram illustreert de volledige *Docs-as-Code* levenscyclus: van het aanmaken van een nieuw begrip of foutmelding door een student-contributor, over de geautomatiseerde JSON-schema- en linkvalidatie in GitHub Actions, tot de 1-klik review door een lector en de uiteindelijke publicatie naar GitHub Pages.

```mermaid
sequenceDiagram
    autonumber
    actor Contributor as Student-Contributor / Peer-Tutor
    participant Repo as GitHub Repository (src/content/)
    participant CI as GitHub Actions CI (Node.js & VitePress)
    actor Lector as Lector / Vakverantwoordelijke
    participant Pages as GitHub Pages CDN
    actor Student as Student (AJ1 & AJ2)

    Contributor->>Repo: Maakt feature-branch & voegt Markdown-bestand toe met YAML frontmatter
    Contributor->>Repo: Opent Pull Request naar main
    Repo->>CI: Triggert pull_request workflow

    CI->>CI: Voert "node --test tests/**/*.test.js" uit (begrip.schema.json & error.schema.json)
    CI->>CI: Controleert geldigheid van vakcodes (PRGB..WPP) en interne Markdown-links

    alt Schema-validatie faalt of dode link gevonden
        CI-->>Repo: Rapporteert foutmelding (exit code 1) & blokkeert Merge-knop
        Repo-->>Contributor: Toont exacte validatiefout in PR-overzicht
        Contributor->>Repo: Corrigeert YAML frontmatter / link en pusht nieuwe commit
        Repo->>CI: Herstart validatie-workflow
    end

    CI->>CI: Test VitePress productie-build ("vitepress build src")
    CI-->>Repo: Alle checks groen (Schema OK, Links OK, Build OK)

    Repo-->>Lector: Notificatie: PR klaar voor inhoudelijke review
    Lector->>Repo: Controleert didactische kwaliteit en klikt op "Merge pull request" (1-klik)

    Repo->>CI: Triggert push-op-main deploy-workflow
    CI->>CI: Bouwt statische HTML, Vue-chunks en MiniSearch-zoekindex
    CI->>Pages: Publiceert dist/-artefact naar GitHub Pages CDN

    Student->>Pages: Opent HoGent DevDocs & zoekt met Ctrl + K
    Pages-->>Student: Serveert direct het nieuwe artikel inclusief bijgewerkte zoekindex
```
