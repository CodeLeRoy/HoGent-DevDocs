# Use Case Model & User Stories

![HoGent](https://img.shields.io/badge/HoGent-Graduaat%20Programmeren-000000?style=flat-square) ![Docs](https://img.shields.io/badge/Docs--as--Code-VitePress%20v1.6.4-004b87?style=flat-square) ![Status](https://img.shields.io/badge/Status-Actueel-e6007e?style=flat-square)

*Overzicht van systeemactoren, use cases, user stories (INVEST & Gherkin) en de actuele traceability matrix van **HoGent DevDocs**.*

---

## 1. Systeemoverzicht & Actoren

| Actor | Rol & Verantwoordelijkheid | Primair Doel |
| :--- | :--- | :--- |
| **Student (AJ1 & AJ2)** | Primaire eindgebruiker binnen het Graduaat Programmeren (`SEM1` t.e.m. `SEM4`). | Snel begrippen (A–Z), foutmeldingen (*Errors Eerste Hulp*), Cross-Course vergelijkingen en Semester Starter-Kits opzoeken. |
| **Student-Contributor / Peer-Tutor** | Student of peer-tutor die nieuwe begrippen, veelvoorkomende errors of verbeteringen indient. | Laagdrempelig bijdragen via de GitHub Issue Forms (`nieuwe-error.yml`, `nieuw-begrip.yml`) of een Pull Request met de PR-checklist. |
| **Lector / Code Owner (`@CodeLeRoy`)** | Vakverantwoordelijke en repository-eigenaar (automatisch toegewezen via `.github/CODEOWNERS`). | Inhoudelijke juistheid en vakoverschrijdende standaarden bewaken en gevalideerde PR's met één klik mergen. |
| **GitHub Actions CI/CD** | Geautomatiseerde pipelines (`docs-ci.yml` en `deploy-pages.yml`). | Elke push en PR valideren via `npm test` (`tests/content.test.js`) en `npm run docs:build`, en bij merge naar `main` automatisch publiceren naar GitHub Pages. |

```mermaid
flowchart LR
    Student(("Student\n(AJ1 & AJ2)"))
    Contributor(("Student-Contributor /\nPeer-Tutor"))
    Lector(("Lector /\nCode Owner"))
    CIBot(("GitHub Actions\nCI/CD"))

    subgraph "Systeemgrens: HoGent DevDocs (VitePress v1.6.4 & GitHub Pages)"
        UC1(["UC1: Begrippen & Errors Direct Opzoeken (Ctrl + K / MiniSearch)"])
        UC2(["UC2: Interactief Filteren in A-Z Overzichten (CatalogTable & PageBadges)"])
        UC3(["UC3: Cross-Course & Rosetta Stone Vergelijken"])
        UC4(["UC4: Semester Starter-Kits Raadplegen (SEM1, SEM2, SEM3)"])
        UC5(["UC5: Nieuwe Content Aanvragen of Indienen (Issue Forms & Pull Requests)"])
        UC6(["UC6: Geautomatiseerde Validatie & Publicatie (docs-ci & deploy-pages)"])
    end

    Student --> UC1
    Student --> UC2
    Student --> UC3
    Student --> UC4

    Contributor --> UC1
    Contributor --> UC5

    Lector --> UC3
    Lector --> UC4
    Lector --> UC5

    UC5 -. "Triggert bij PR / Push" .-> UC6
    CIBot --> UC6
```

---

## 2. Use Cases

### UC1: Begrippen & Errors Direct Opzoeken (`Ctrl + K` / MiniSearch)
* **Primaire actor:** Student (AJ1 & AJ2)
* **Precondities:** De student opent HoGent DevDocs op GitHub Pages (`/HoGent-DevDocs/`) of lokaal; de VitePress lokale MiniSearch-index is geladen.
* **Postcondities:** De student bereikt binnen seconden de juiste begrippenkaart of foutoplossing.
* **Hoofdscenario:**
  1. De student drukt op `Ctrl + K` (of klikt op de zoekbalk) en typt een term (bijv. `"Dependency Injection"`, `"Index"`) of foutmelding (bijv. `"NullReferenceException"`, `"CORS"`).
  2. MiniSearch doorzoekt client-side alle begrippen, errors, cross-course gidsen en starter-kits.
  3. De student opent het resultaat en ziet bovenaan de pagina automatisch de **`PageBadges`** (categorie, semester, kleurgecodeerde vakcode en klikbare gerelateerde vakcodes).

### UC2: Interactief Filteren in A–Z Overzichten (`CatalogTable` & `PageBadges`)
* **Primaire actor:** Student (AJ1 & AJ2)
* **Precondities:** De student navigeert naar `/content/begrippen/` (`411` begrippen) of `/content/errors/` (`98` errors), gevoed door de build-time data loaders (`begrippen.data.ts` en `errors.data.ts`).
* **Postcondities:** De overzichtstabel toont enkel de items die voldoen aan de gekozen combinatie van semester, vakcode, beginletter en zoekterm.
* **Hoofdscenario:**
  1. `CatalogTable.vue` toont live tellers voor het totaal aantal items, klikbare **Semester-pills** (`Alle`, `Semester 1` t.e.m. `Semester 4`), klikbare **Vak-badges** (`PRGB`, `DW1`, `DB`, `SO1`, `WEB1`, `PRG1`, `DW2`, `SO2`, `WEB2`, `PRG2`, `WEB3`, `CLOUD`), een realtime zoekveld en een **A–Z letterbalk**.
  2. De student klikt op een semester-pill, vak-badge of beginletter (of komt binnen via een klikbare `PageBadges`-link met `?vak=DB` of `?semester=SEM1`).
  3. De tabel filtert realtime zonder paginaherlading; bij `0` resultaten verschijnt een duidelijke melding met een resetknop.
  4. Elke rij linkt via VitePress `withBase(item.url)` naar de juiste detailpagina op zowel `localhost` als `/HoGent-DevDocs/`.

### UC3: Cross-Course & Rosetta Stone Vergelijken
* **Primaire actor:** Student (AJ1 & AJ2), Lector
* **Precondities:** De gebruiker opent `/content/cross-course/`.
* **Hoofdscenario:**
  1. De linkerzijbalk toont de vier vakoverschrijdende gidsen: *Overzicht & Huisstijl*, *Rosetta Stone: C# vs. SQL vs. TS*, *ERD vs. UML & EF Core* en *Request-Response Architectuur*.
  2. De gebruiker vergelijkt naamgevingsconventies, collecties, nullability, LINQ/SQL/TS-pijplijnen, `Task<T>` vs. `Promise<T>`, datamodellering en de volledige end-to-end HTTP-flow, met rechtstreekse links naar achterliggende begrippen en errors.

### UC4: Semester Starter-Kits Raadplegen (`SEM1`, `SEM2`, `SEM3`)
* **Primaire actor:** Student (AJ1 & AJ2)
* **Precondities:** De student start aan een nieuw semester en opent `/content/starter-kits/`.
* **Hoofdscenario:**
  1. De student bekijkt eerst de algemene Git & GitHub basis-checklist op `/content/starter-kits/`.
  2. Vervolgens kiest de student de gids voor zijn semester (`sem1-starter-kit`, `sem2-starter-kit` of `sem3-starter-kit`) met tooling-checklist, aanbevolen mappenstructuur, kopieerbare `.gitignore`, `docker-compose.yml` (SEM3) en veelvoorkomende opstartfouten gelinkt naar `/content/errors/`.

### UC5: Nieuwe Content Aanvragen of Indienen (Issue Forms & Pull Requests)
* **Primaire actor:** Student-Contributor / Peer-Tutor (met `@CodeLeRoy` als Code Owner)
* **Hoofdscenario:**
  1. Een student zonder Git-ervaring meldt een ontbrekend begrip of foutmelding via de gestructureerde GitHub Issue Forms (`.github/ISSUE_TEMPLATE/nieuwe-error.yml` of `nieuw-begrip.yml`).
  2. Een contributor maakt een feature-branch, voegt een Markdown-bestand toe in `src/content/begrippen/<vak>/` of `src/content/errors/<vak>/`, vult de verplichte YAML-frontmatter in (met officiële vakcodes in `gerelateerde_vakken`), verifieert lokaal met `npm test` en `npm run docs:build`, en opent een Pull Request op basis van `.github/PULL_REQUEST_TEMPLATE.md`.
  3. GitHub wijst automatisch `@CodeLeRoy` toe als reviewer via `.github/CODEOWNERS`.

### UC6: Geautomatiseerde Validatie & Publicatie (`docs-ci.yml` & `deploy-pages.yml`)
* **Primaire actor:** GitHub Actions CI/CD
* **Hoofdscenario:**
  1. Bij elke push en Pull Request naar `main` draait `.github/workflows/docs-ci.yml` (`Docs & Schema CI`) op Node.js 22:
     - `npm test` (`tests/content.test.js`): controleert frontmatter, vak-submappen, geldigheid van `gerelateerde_vakken` en dode interne links.
     - `npm run docs:build`: verifieert de build-time data loaders, dynamische sidebar, Vue SFC-compilatie en statische sitegeneratie.
  2. Bij een merge naar `main` bouwt `.github/workflows/deploy-pages.yml` de site en publiceert `src/.vitepress/dist` automatisch naar GitHub Pages.

---

## 3. User Stories (INVEST & Gherkin)

### US-01: Razendsnel Jargon & Errors Opzoeken (`Ctrl + K` en A–Z Tabel)
* **Als** student in het Graduaat Programmeren (`AJ1` of `AJ2`),
* **wil ik** zowel via `Ctrl + K` als via een interactieve A–Z tabel kunnen zoeken en filteren op semester, vakcode en beginletter,
* **zodat** ik tijdens labo's en examenvoorbereiding binnen seconden de juiste uitleg of foutoplossing vind.

```gherkin
Scenario: Filteren in de Begrippenlijst via vak-badge en beginletter (Happy Path)
  Given de student bevindt zich op "/content/begrippen/"
  When de student klikt op de semester-pill "Semester 1", de vak-badge "DB" en de letter "I"
  Then toont CatalogTable het begrip "Index" met een klikbare link naar "/HoGent-DevDocs/content/begrippen/db/database-index"
  And worden de zichtbare tellers live bijgewerkt

Scenario: Combinatie van filters levert 0 resultaten op (Edge Case)
  Given de student heeft een zoekterm ingevoerd waarvoor geen items matchen
  Then toont CatalogTable een duidelijke lege melding en een knop "Alle filters resetten"
```

### US-02: Doorklikken via Automatische Metadata-Badges op Detailpagina's
* **Als** student die een begrip of foutmelding leest,
* **wil ik** bovenaan de pagina direct zien tot welk semester, vak en welke gerelateerde vakken het artikel behoort,
* **zodat** ik met één klik naar het gefilterde overzicht van dat vak kan springen.

```gherkin
Scenario: Klikken op een gerelateerde vakcode op een begrippenpagina
  Given de student leest "/content/begrippen/db/database-index"
  Then toont PageBadges bovenaan de pagina de badges "Begrip", "Semester 1", "DB" en de gerelateerde vakcodes
  When de student klikt op een vak-badge met "?vak=SO1"
  Then opent "/content/begrippen/" met het vakfilter "SO1" automatisch geactiveerd
```

### US-03: Cross-Course Conventies & End-to-End Architectuur Begrijpen
* **Als** student die vakken uit AJ1 en AJ2 combineert in een project,
* **wil ik** in één sectie de Rosetta Stone (C# vs. SQL vs. TS), ERD vs. UML & EF Core en de volledige Request-Response flow kunnen raadplegen,
* **zodat** ik naamgeving, modellering en API-architectuur consequent toepas over alle vakken heen.

```gherkin
Scenario: Raadplegen van de Rosetta Stone en doorklikken naar begrippen
  Given de student opent "/content/cross-course/rosetta-stone-csharp-sql-ts"
  When de student de tabel voor filteren, sorteren en projecteren bekijkt
  Then ziet de student zij-aan-zij voorbeelden voor C# LINQ, SQL en TypeScript met werkende links naar "/content/begrippen/" en "/content/errors/"
```

### US-04: Vliegende Start met Semester Starter-Kits
* **Als** student aan de start van `SEM1`, `SEM2` of `SEM3`,
* **wil ik** een kant-en-klare opstartgids met tooling, mappenstructuur, `.gitignore`, `docker-compose.yml` en opstartfouten,
* **zodat** mijn ontwikkelomgeving vanaf week 1 foutloos staat.

```gherkin
Scenario: Opzetten van een SEM3 Full-Stack project
  Given de student opent "/content/starter-kits/sem3-starter-kit"
  Then vindt de student een kopieerbare "docker-compose.yml" met gepinde PostgreSQL-tag, ".env.example", ".gitignore" en directe links naar veelvoorkomende Docker/CORS/EF Core fouten
```

### US-05: Gestructureerd Bijdragen & Geautomatiseerde Kwaliteitsbewaking
* **Als** bijdrager of Code Owner (`@CodeLeRoy`),
* **wil ik** dat nieuwe errors/begrippen via gestructureerde Issue Forms binnenkomen en elke Pull Request automatisch op frontmatter, geldige vakcodes en dode links wordt gecontroleerd,
* **zodat** de kennisbank altijd foutloos blijft en met één klik gepubliceerd kan worden.

```gherkin
Scenario: Pull Request met ongeldige vakcode in gerelateerde_vakken of dode link (Edge Case)
  Given een PR voegt een artikel toe met "gerelateerde_vakken: ['ONBEKEND']" of een link naar "/content/begrippen/db/bestaat-niet"
  When GitHub Actions "docs-ci.yml" de opdracht "npm test" uitvoert
  Then faalt "tests/content.test.js" met het exacte bestand en regelnummer en blokkeert CI de merge
```

---

## 4. Traceability Matrix

| Vakcode / Onderdeel | Opleidingsonderdeel / Functionaliteit | Content & Implementatie | Validatie & CI |
| :--- | :--- | :--- | :--- |
| **SEM1 (`PRGB`, `DW1`, `DB`, `SO1`, `WEB1`)** | AJ1 Semester 1 kernvakken | `src/content/begrippen/{prgb,dw1,db,so1,web1}/`, `src/content/errors/{prgb,dw1,db,so1,web1}/`, `src/content/starter-kits/sem1-starter-kit.md` | `tests/content.test.js` + `docs-ci.yml` |
| **SEM2 (`PRG1`, `DW2`, `SO2`, `WEB2`)** | AJ1 Semester 2 kernvakken | `src/content/begrippen/{prg1,dw2,so2,web2}/`, `src/content/errors/{prg1,dw2,so2,web2}/`, `src/content/starter-kits/sem2-starter-kit.md` | `tests/content.test.js` + `docs-ci.yml` |
| **SEM3 (`PRG2`, `WEB3`, `CLOUD`)** | AJ2 Semester 3 kernvakken | `src/content/begrippen/{prg2,web3,cloud}/`, `src/content/errors/{prg2,web3,cloud}/`, `src/content/starter-kits/sem3-starter-kit.md` | `tests/content.test.js` + `docs-ci.yml` |
| **SEM4** | AJ2 Semester 4 *(voorbereid)* | Dynamische sidebar placeholder in `src/.vitepress/config.mts` + `SEM4`-ondersteuning in loaders en `tests/content.test.js` | `tests/content.test.js` + `npm run docs:build` |
| **Cross-Course** | Huisstijl, Rosetta Stone, ERD vs. UML & EF Core, Request-Response | `src/content/cross-course/{index,rosetta-stone-csharp-sql-ts,erd-vs-uml-en-orm,request-response-architectuur}.md` | Dead-link test in `tests/content.test.js` + `docs-ci.yml` |
| **Platform & UX** | VitePress v1.6.4, Data Loaders, `CatalogTable`, `PageBadges`, HOGENT-huisstijl | `src/.vitepress/config.mts`, `src/.vitepress/theme/{index.ts,custom.css,catalogLoader.ts}`, `components/{CatalogTable,PageBadges}.vue`, `src/public/{logo-pos,logo-neg,favicon}.svg` | `npm run docs:build` + `deploy-pages.yml` |
| **Governance** | Samenwerking, review & templates | `.github/CODEOWNERS`, `.github/ISSUE_TEMPLATE/{nieuwe-error,nieuw-begrip}.yml`, `.github/PULL_REQUEST_TEMPLATE.md`, `.github/workflows/{docs-ci,deploy-pages}.yml` | GitHub Actions (`docs-ci.yml` & `deploy-pages.yml`) |
