# Use Case Model & User Stories

![HoGent](https://img.shields.io/badge/HoGent-Graduaat%20Programmeren-181717?style=flat-square) ![Docs](https://img.shields.io/badge/Docs--as--Code-VitePress-2ea44f?style=flat-square) ![Status](https://img.shields.io/badge/Status-Voltooid-0082C8?style=flat-square)

*Overzicht van systeemactoren, use cases en geprioriteerde user stories (INVEST & Gherkin) — Kerndoel: Heldere functionele scope voor de HoGent-DevDocs kennisbank*

---

## 1. Systeemoverzicht & Actoren

| Actor | Rol & Verantwoordelijkheid | Primair Doel |
| :--- | :--- | :--- |
| **Student (AJ1 & AJ2)** | Primaire eindgebruiker binnen het Graduaat Programmeren (Semester 1 t.e.m. 4). | Snel vakjargon (A–Z), foutmeldingen ("Rode Tekst"), cross-course conventies en Starter-Kit handleidingen opzoeken. |
| **Student-Contributor / Peer-Tutor** | Gevorderde student of peer-tutor die ontbrekende begrippen, veelvoorkomende errors of verduidelijkingen toevoegt via Git. | Laagdrempelig nieuwe Markdown-artikels of correcties indienen via een GitHub Pull Request volgens vaste frontmatter-schema's. |
| **Lector / Vakverantwoordelijke** | Docent en domeinexpert voor één of meerdere opleidingsonderdelen (`PRGB`, `DW1`, `DB`, `SO1`, `WEB1`, `PG1`, `PG2`, `DW2`, `SO2`, `WEB2`, `WEB3`, `CLOUD`, `WPP`). | Vakoverschrijdende afspraken borgen, naamgevingsconventies (`.editorconfig`, ERD vs. UML) beheren en PR's met één klik inhoudelijk goedkeuren. |
| **GitHub Actions CI Bot** | Geautomatiseerde CI/CD-pipeline op GitHub (`node --test` & VitePress SSG build). | Elke commit en Pull Request automatisch valideren op JSON-schema's (`begrip.schema.json`, `error.schema.json`) en dode links, en bij merge publiceren naar GitHub Pages. |

```mermaid
flowchart LR
    Student(("Student\n(AJ1 & AJ2)"))
    Contributor(("Student-Contributor /\nPeer-Tutor"))
    Lector(("Lector /\nVakverantwoordelijke"))
    CIBot(("GitHub Actions\nCI Bot"))

    subgraph "Systeemgrens: HoGent DevDocs (VitePress & GitHub Pages)"
        UC1(["UC1: Begrippen & Foutmeldingen Direct Opzoeken (Ctrl + K / MiniSearch)"])
        UC2(["UC2: Filteren op Opleidingsonderdeel & Beginletter (A-Z)"])
        UC3(["UC3: Cross-Course Conventies & Diagramregels Vergelijken (Rosetta Stone / ERD vs. UML)"])
        UC4(["UC4: Starter-Kit Documentatie & Installatiegidsen Raadplegen"])
        UC5(["UC5: Nieuwe Content Bijdragen via GitHub Pull Request"])
        UC6(["UC6: Geautomatiseerde Schema-validatie & Publicatie naar GitHub Pages"])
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

### UC1: Begrippen & Foutmeldingen Direct Opzoeken (`Ctrl + K` / MiniSearch)

* **Primaire actor:** Student (AJ1 & AJ2)
* **Precondities:** De student heeft de gepubliceerde HoGent DevDocs webapplicatie geopend in een moderne webbrowser; de lokale VitePress MiniSearch-index is geladen in het browsergeheugen.
* **Postcondities:** De student heeft binnen enkele seconden de verklaring in mensentaal van een programmeerbegrip of de oorzaak en oplossing (fix) van een specifieke foutmelding gevonden.
* **Hoofdscenario:**
  1. De student drukt op de sneltoets `Ctrl + K` (of `Cmd + K` op macOS) of klikt op de zoekbalk in de bovenste navigatiebalk.
  2. Het systeem opent onmiddellijk het modale zoekvenster met focus op het invoerveld.
  3. De student typt een zoekterm, vakjargon (bv. `"Foreign Key"`, `"Polymorfisme"`) of een exacte foutmelding uit de terminal/IDE (bv. `"NullReferenceException"`, `"CS0103"`, `"EADDRINUSE"`).
  4. De client-side MiniSearch-engine doorzoekt realtime de titels, synoniemen, vakcodes en inhoud van `src/content/begrippen/` en `src/content/errors/` zonder netwerkvertraging.
  5. Het systeem toont een gegroepeerde lijst met de meest relevante treffers, inclusief sectie-aanduiding en gemarkeerde trefwoorden.
  6. De student selecteert het gewenste resultaat met de pijltjestoetsen en drukt op `Enter`.
  7. Het systeem navigeert direct naar het artikel met de mensentaal-uitleg, gekoppelde vakcodes en concrete codevoorbeelden of stappenplannen om de fout op te lossen.
* **Alternatief scenario (0 zoekresultaten):**
  * 4a. Indien geen enkel document matcht met de ingevoerde zoekterm, toont het zoekvenster een duidelijke melding (*"Geen resultaten gevonden voor [zoekterm]"*) met een suggestie om de spelling te controleren of het ontbrekende begrip aan te vragen via GitHub.

### UC2: Filteren op Opleidingsonderdeel & Beginletter (A–Z)

* **Primaire actor:** Student (AJ1 & AJ2)
* **Precondities:** De student bevindt zich op de overzichtspagina van de Jargon Buster (`src/content/begrippen/`) of Eerste Hulp bij Rode Tekst (`src/content/errors/`).
* **Postcondities:** De zichtbare lijst van begrippen of foutmeldingen is gefilterd op het geselecteerde opleidingsonderdeel (vakcode) en/of de gekozen beginletter.
* **Hoofdscenario:**
  1. De student opent de overzichtspagina **Begrippen (A–Z)** (`/content/begrippen/`).
  2. Het systeem toont alle gepubliceerde begrippen alfabetisch, voorzien van een interactieve vakcode-filterbalk (`PRGB`, `DW1`, `DB`, `SO1`, `WEB1`, `PG1`, `PG2`, `DW2`, `SO2`, `WEB2`, `WEB3`, `CLOUD`, `WPP`) en een alfabetische snelkiezer (`A` t.e.m. `Z`).
  3. De student selecteert een specifieke vakcode (bv. `DB` voor Databanken of `PRGB` voor Programmeren Basis).
  4. Het systeem filtert de lijst client-side op basis van de `courses`-array in de YAML frontmatter van elk begrip.
  5. De student klikt aanvullend op een beginletter in de A–Z balk (bv. `N` voor *Normalisatie*).
  6. Het systeem scrollt of filtert direct naar de begrippen onder de letter `N` die gekoppeld zijn aan het gekozen vak en toont per item de korte samenvatting en vakbadges.

### UC3: Cross-Course Conventies & Diagramregels Vergelijken (Rosetta Stone / ERD vs. UML)

* **Primaire actor:** Student (AJ1 & AJ2), Lector / Vakverantwoordelijke
* **Precondities:** De gebruiker navigeert naar de sectie **Cross-Course** (`/content/cross-course/`).
* **Postcondities:** De gebruiker heeft inzicht in het verband tussen verschillende programmeertalen, naamgevingsregels (`.editorconfig`) en modelleringstechnieken (ERD in `DB` versus UML Klassendiagrammen in `SO1`/`SO2` en C#-implementatie in `PRGB`/`PG1`/`PG2`).
* **Hoofdscenario:**
  1. De student selecteert in het hoofdmenu **Cross-Course** (`src/content/cross-course/`).
  2. Het systeem presenteert drie kernoverzichten:
     * **Rosetta Stone vergelijkingstabellen:** Side-by-side conceptvergelijking tussen C# (`PRGB`/`PG1`/`PG2`), JavaScript/TypeScript (`WEB1`/`WEB2`/`WEB3`) en SQL (`DB`).
     * **Uniforme Naamgevingsconventies & `.editorconfig`:** Overzicht van `PascalCase`, `camelCase`, `_camelCase` en `snake_case` regels per taal en laag.
     * **ERD vs. UML Cheatsheet:** Visuele Mermaid-vergelijking van hoe een domeinconcept (bv. 1-op-veel relatie, tussentabel, kardinaliteit en zichtbaarheid `+`/`-`) wordt gemodelleerd in `DB` (3NF ERD) tegenover `SO1`/`SO2` (UML `classDiagram`).
  3. De student wisselt tussen de tabbladen of tabellen om te controleren hoe een concept uit het ene vak exact vertaald wordt naar een ander vak.
  4. Indien gewenst downloadt of kopieert de student de standaard `.editorconfig`-configuratie voor gebruik in zijn eigen Visual Studio / VS Code project.

### UC4: Starter-Kit Documentatie & Installatiegidsen Raadplegen

* **Primaire actor:** Student (AJ1 & AJ2)
* **Precondities:** De student start aan een nieuw semester of het Werkplekproject (`WPP`) en moet de officiële HoGent Starter-Kit voor zijn traject configureren.
* **Postcondities:** De student heeft de juiste Starter-Kit (`AJ1-S1`, `AJ1-S2` of `AJ2`) foutloos geïnstalleerd, kent de mappenstructuur en weet welke commando's en extensies vereist zijn.
* **Hoofdscenario:**
  1. De student klikt in de hoofdnavigatie op **Starter-Kits** (`/content/starter-kits/`).
  2. Het systeem toont een keuzematrix op basis van het studietraject:
     * **Starter-Kit AJ1-S1:** Focus op `PRGB`, `DW1`, `DB`, `SO1` en `WEB1` (basis CLI, Git, HTML/CSS/JS, C# console & relationele databanken).
     * **Starter-Kit AJ1-S2:** Focus op `PG1`, `DW2`, `SO2` en `WEB2` (OOP, testen, frontend frameworks en geavanceerde Git-workflows).
     * **Starter-Kit AJ2:** Focus op `PG2`, `WEB3`, `CLOUD` en `WPP` (full-stack architectuur, Docker, CI/CD en cloud deployment).
  3. De student kiest de gids voor zijn huidige traject.
  4. Het systeem toont de stapsgewijze installatie-instructies, vereiste SDK-versies, standaard scripts en veelvoorkomende setup-problemen (met directe links naar relevante pagina's in `src/content/errors/`).
  5. De student voert de stappen lokaal uit en verifieert zijn werkomgeving aan de hand van de ingebouwde checklist.

### UC5: Nieuwe Content Bijdragen via GitHub Pull Request

* **Primaire actor:** Student-Contributor / Peer-Tutor (met Lector als reviewer)
* **Precondities:** De contributor heeft een GitHub-account en heeft de documentatie in `docs/werkwijzers/` geraadpleegd.
* **Postcondities:** Een nieuw of verbeterd Markdown-bestand met geldige YAML frontmatter is ingediend als Pull Request en na goedkeuring door een lector gemerged in de `main`-branch.
* **Hoofdscenario:**
  1. De contributor klikt onderaan een bestaande pagina op *"Bewerk deze pagina op GitHub"* of maakt in een feature-branch (`feature/add-begrip-dependency-injection`) een nieuw `.md`-bestand aan in `src/content/begrippen/` of `src/content/errors/`.
  2. De contributor vult bovenaan het bestand de verplichte YAML frontmatter in conform `src/schemas/begrip.schema.json` of `src/schemas/error.schema.json` (zoals `title`, `slug`, `category`, `courses`, `semester` en `summary`).
  3. De contributor schrijft de inhoud volgens het standaardtemplate (mensentaal-definitie, praktijkvoorbeeld en gerelateerde begrippen; of oorzaak, foutboodschap en stap-voor-stap oplossing bij een error).
  4. De contributor draait lokaal `npm test` (`node --test tests/**/*.test.js`) om te verifiëren dat alle frontmatter en interne links valide zijn, en opent vervolgens een Pull Request op GitHub.
  5. De Lector ontvangt een melding, bekijkt de diff en ziet dat de geautomatiseerde GitHub Actions checks groen staan.
  6. De Lector keurt de Pull Request goed en merget deze met één klik naar `main`.

### UC6: Geautomatiseerde Schema-validatie & Publicatie naar GitHub Pages

* **Primaire actor:** GitHub Actions CI Bot
* **Precondities:** Er wordt een Pull Request geopend/bijgewerkt of een commit gepusht naar de `main`-branch van de GitHub-repository.
* **Postcondities:** Alle Markdown-documenten zijn gevalideerd tegen de JSON-schema's en gecontroleerd op dode links; bij een push naar `main` staat de nieuwe statische VitePress-build live op GitHub Pages.
* **Hoofdscenario:**
  1. GitHub detecteert een `pull_request` of `push` event en start de CI/CD-workflow.
  2. De GitHub Actions runner checkt de repository uit en installeert de Node.js-afhankelijkheden.
  3. De runner voert `npm test` (`node --test tests/**/*.test.js`) uit:
     * Elk bestand in `src/content/begrippen/**/*.md` wordt gevalideerd tegen `src/schemas/begrip.schema.json`.
     * Elk bestand in `src/content/errors/**/*.md` wordt gevalideerd tegen `src/schemas/error.schema.json`.
     * Alle vakcodes worden getoetst aan de toegestane lijst (`PRGB`, `DW1`, `DB`, `SO1`, `WEB1`, `PG1`, `PG2`, `DW2`, `SO2`, `WEB2`, `WEB3`, `CLOUD`, `WPP`).
     * Alle interne Markdown-links tussen artikels en werkwijzers worden gecontroleerd op bestaan.
  4. De runner voert `npm run docs:build` (`vitepress build src`) uit om te garanderen dat de statische bundel en de MiniSearch-zoekindex foutloos compileren.
  5. Indien de trigger een merge naar `main` betreft en alle checks slagen, uploadt de workflow het gegenereerde `src/.vitepress/dist`-artefact en publiceert dit automatisch naar **GitHub Pages**.
* **Alternatief scenario (Validatiefout in frontmatter of dode link):**
  * 3a. Indien een verplicht YAML-veld ontbreekt, een ongeldige vakcode is ingevoerd of een interne link naar een niet-bestaand bestand verwijst, faalt de testrunner met een expliciete foutmelding (inclusief bestandsnaam en regel/veld) en blokkeert GitHub het mergen van de Pull Request.

---

## 3. User Stories (INVEST & Gherkin)

### US-01: Razendsnel Jargon Opzoeken in Mensentaal (Student AJ1 & AJ2)

* **Als** eerstejaarsstudent in het Graduaat Programmeren (`AJ1`),
* **wil ik** via `Ctrl + K` onmiddellijk een technisch begrip kunnen opzoeken en een uitleg in begrijpelijke mensentaal krijgen,
* **zodat** ik tijdens hoorcolleges en labo's van `PRGB`, `DW1`, `DB`, `SO1` en `WEB1` niet vastloop op onbekend vakjargon.

```gherkin
Scenario: Succesvol opzoeken van een bestaand begrip via sneltoets (Happy Path)
  Given de student bevindt zich op een willekeurige pagina van HoGent DevDocs
  And de lokale MiniSearch-zoekindex is geladen in de browser
  When de student op "Ctrl + K" drukt en de zoekterm "Foreign Key" invoert
  Then toont het zoekvenster direct het resultaat "Foreign Key (Vreemde Sleutel)" uit "src/content/begrippen/"
  And ziet de student bij het openen van het resultaat een uitleg in mensentaal, de gekoppelde vakcodes ["DB", "SO1", "PG1"] en een concreet voorbeeld

Scenario: Zoekopdracht levert geen resultaten op (Edge Case - 0 zoekresultaten)
  Given het modale zoekvenster is geopend via "Ctrl + K"
  When de student een onbestaande term "QuantumBlockchainCompiler99" invoert
  Then toont het systeem duidelijk de melding "Geen resultaten gevonden"
  And crasht de zoekinterface niet en blijft het zoekveld actief voor een nieuwe invoer
```

### US-02: Eerste Hulp bij Rode Tekst / Foutmeldingen Oplossen (Student AJ1 & AJ2)

* **Als** student die tijdens het programmeren een cryptische foutmelding in de terminal of compiler krijgt,
* **wil ik** de exacte foutcode of fouttekst kunnen plakken in de sectie *Eerste Hulp bij Rode Tekst*,
* **zodat** ik direct begrijp wat de oorzaak is en welke concrete stappen ik moet uitvoeren om de fout op te lossen.

```gherkin
Scenario: Opzoeken van een veelvoorkomende C# of Node.js foutmelding (Happy Path)
  Given de student krijgt in zijn IDE een "NullReferenceException" tijdens een labo voor "PRGB" of "PG1"
  When de student in DevDocs zoekt op "NullReferenceException" en het artikel in "src/content/errors/" opent
  Then toont de pagina drie duidelijk gescheiden onderdelen: "Wat betekent deze fout?", "Typische oorzaak (met foutief codevoorbeeld)" en "Hoe los je dit op? (met verbeterd codevoorbeeld)"
  And zijn de gerelateerde vakcodes ("PRGB", "PG1", "PG2") zichtbaar in de artikelheader

Scenario: Filteren van foutmeldingen op programmeeromgeving of vakcode
  Given de student bevindt zich op het overzicht "/content/errors/"
  When de student filtert op het vak "DW1" (Digitale Werkomgeving 1)
  Then worden enkel foutmeldingen getoond die relevant zijn voor Git, CLI en werkomgevingen (zoals "fatal: not a git repository" of "merge conflict")
```

### US-03: Filteren op Vakcode en Beginletter A–Z (Student AJ1 & AJ2)

* **Als** student die zich voorbereidt op een toets of examen van een specifiek opleidingsonderdeel,
* **wil ik** de begrippenlijst kunnen filteren op één vakcode (bv. `SO1` of `CLOUD`) en op beginletter (`A–Z`),
* **zodat** ik gericht alle relevante termen voor dat ene vak kan herhalen zonder afgeleid te worden door leerstof uit andere semesters.

```gherkin
Scenario: Gecombineerd filteren op opleidingsonderdeel en beginletter (Happy Path)
  Given de student bevindt zich op de Jargon Buster overzichtspagina "/content/begrippen/"
  When de student de vakfilter "DB" activeert en op de beginletter "N" klikt
  Then toont het overzicht uitsluitend begrippen die starten met de letter "N" én waarvan de frontmatter-eigenschap "courses" de waarde "DB" bevat (zoals "Normalisatie (1NF, 2NF, 3NF)" en "NULL-waarde")

Scenario: Combinatie van vakfilter en beginletter bevat geen items (Edge Case)
  Given de student heeft op "/content/begrippen/" de vakfilter "WEB1" geselecteerd
  When de student op de beginletter "Q" klikt waarvoor geen WEB1-begrippen bestaan
  Then toont het systeem een vriendelijke lege status "Geen begrippen gevonden voor WEB1 onder de letter Q" met een knop "Filters wissen"
```

### US-04: Cross-Course Rosetta Stone & ERD vs. UML Vergelijken (Student AJ1 & AJ2)

* **Als** student die gelijktijdig `DB`, `SO1`, `PRGB` en `WEB1` volgt,
* **wil ik** in één overzicht (Rosetta Stone & ERD vs. UML cheatsheet) zien hoe hetzelfde concept in elk vak genoemd, getekend en geprogrammeerd wordt,
* **zodat** ik geen notaties door elkaar haal (zoals `snake_case` tabellen in `DB` versus `PascalCase` klassen in `SO1`/`PRGB`).

```gherkin
Scenario: Vergelijken van ERD-notatie (DB) met UML Klassendiagram (SO1/SO2) en C# (PRGB/PG1)
  Given de student opent het artikel "ERD vs. UML Cheatsheet" in "/content/cross-course/"
  When de student de sectie over associaties en naamgeving raadpleegt
  Then ziet de student naast elkaar het Mermaid "erDiagram" (met PK/FK en kraaienpootnotatie voor "DB"), het Mermaid "classDiagram" (met "+/-" zichtbaarheid en navigatie-eigenschappen voor "SO1"/"SO2") en de bijhorende C#-klasse conform ".editorconfig"
```

### US-05: Starter-Kit Handleidingen Raadplegen per Traject (Student AJ1 & AJ2)

* **Als** student aan de start van `AJ1-S1`, `AJ1-S2` of `AJ2`,
* **wil ik** een stap-voor-stap handleiding voor mijn specifieke HoGent Starter-Kit kunnen volgen,
* **zodat** mijn ontwikkelomgeving, linters en projectstructuur vanaf dag één overeenkomen met de eisen van de opleiding en het Werkplekproject (`WPP`).

```gherkin
Scenario: Raadplegen van de Starter-Kit gids voor het juiste semester (Happy Path)
  Given de student navigeert naar "/content/starter-kits/"
  When de student kiest voor "Starter-Kit AJ1-S2"
  Then toont de pagina de exacte vereisten, installatiecommando's en configuratie voor de vakken "PG1", "DW2", "SO2" en "WEB2"
  And bevat de pagina werkende snelkoppelingen naar veelvoorkomende installatiefouten in "/content/errors/"
```

### US-06: Nieuw Begrip of Foutmelding Indienen via Pull Request (Student-Contributor / Peer-Tutor)

* **Als** Student-Contributor of Peer-Tutor,
* **wil ik** via een standaard Markdown-sjabloon en duidelijke werkwijzer (`docs/werkwijzers/`) een nieuw begrip of error-artikel kunnen indienen als Pull Request,
* **zodat** ik medestudenten kan helpen met actuele praktijkvoorbeelden zonder dat ik database-toegang of complexe backend-kennis nodig heb.

```gherkin
Scenario: Indienen van een nieuw begrip met geldige YAML frontmatter (Happy Path)
  Given de contributor maakt een nieuw bestand "src/content/begrippen/idempotentie.md" aan in een feature-branch
  And voorziet het bestand van geldige YAML frontmatter met "title", "slug", "courses: ['DB', 'WEB2', 'CLOUD']", "semester: 2" en "summary"
  When de contributor lokaal "npm test" uitvoert en een Pull Request opent
  Then slagen alle schema- en linkvalidaties zonder fouten
  And is het artikel klaar voor een 1-klik review door een lector
```

### US-07: Geautomatiseerde JSON-Schema & Dode-Link Validatie (GitHub Actions CI Bot)

* **Als** GitHub Actions CI Bot,
* **wil ik** bij elke Pull Request automatisch alle Markdown-bestanden valideren tegen `src/schemas/begrip.schema.json` en `src/schemas/error.schema.json` én controleren op dode links,
* **zodat** foutieve frontmatter, onbestaande vakcodes of gebroken verwijzingen nooit op de live GitHub Pages omgeving terechtkomen.

```gherkin
Scenario: Pull Request bevat een artikel met ontbrekende frontmatter of ongeldige vakcode (Edge Case)
  Given een contributor dient een Pull Request in met een wijziging in "src/content/errors/cors-blocked.md"
  And in de YAML frontmatter ontbreekt het verplichte veld "summary" of staat een ongeldige vakcode "JAVA101"
  When de GitHub Actions CI workflow "node --test tests/**/*.test.js" uitvoert
  Then faalt de CI-check met een specifieke foutmelding die wijst naar "src/content/errors/cors-blocked.md" en het geschonden JSON-schema "src/schemas/error.schema.json"
  And wordt de merge-knop op GitHub geblokkeerd totdat de frontmatter is gecorrigeerd

Scenario: Pull Request bevat een dode interne Markdown-link (Edge Case)
  Given een artikel in "src/content/begrippen/" bevat een link naar "/content/errors/onbestaande-fout.md"
  When de link-validatietest in "tests/" wordt uitgevoerd
  Then rapporteert de testrunner een gebroken link en keert terug met exit-code 1
```

### US-08: Laagdrempelige Inhoudelijke Review & 1-Klik Publicatie (Lector / Vakverantwoordelijke)

* **Als** Lector of Vakverantwoordelijke,
* **wil ik** op een ingediende Pull Request in één oogopslag zien dat alle technische validaties (`tests/*.test.js` en `vitepress build`) groen zijn,
* **zodat** ik mij enkel hoef te focussen op de didactische juistheid en met één klik op *Merge* de kennisbank live kan bijwerken.

```gherkin
Scenario: Lector keurt een gevalideerde Pull Request goed en publiceert naar GitHub Pages (Happy Path)
  Given een Pull Request voor het vak "SO2" heeft een groene status voor alle GitHub Actions checks
  When de lector de inhoudelijke tekst goedkeurt en op "Merge pull request" klikt
  Then bouwt de deploy-workflow automatisch de statische VitePress-site en vernieuwt de MiniSearch-index
  And staat de nieuwe content binnen enkele minuten live op de publieke GitHub Pages URL
```

---

## 4. Traceability Matrix

| ID / Vakcode | Artefact / Opleidingsonderdeel | Implementatie in Repository (`src/content/` & `docs/`) | Schema & Geautomatiseerde Validatie (`src/schemas/` & `tests/`) |
| :--- | :--- | :--- | :--- |
| **PRGB** | Programmeren Basis (AJ1-S1 — C# fundamentals, variabelen, controleflow, methodes) | `src/content/begrippen/`, `src/content/errors/`, `src/content/cross-course/` (Rosetta Stone C# & `.editorconfig`), `src/content/starter-kits/` (AJ1-S1) | `src/schemas/begrip.schema.json`, `src/schemas/error.schema.json` (`courses` enum `PRGB`), `tests/*.test.js` |
| **DW1** | Digitale Werkomgeving 1 (AJ1-S1 — CLI, Git, GitHub, IDE configuratie) | `src/content/begrippen/`, `src/content/errors/` (Git/CLI errors), `src/content/starter-kits/` (AJ1-S1), `docs/werkwijzers/` (Git/PR workflow) | `src/schemas/begrip.schema.json`, `src/schemas/error.schema.json` (`courses` enum `DW1`), `tests/*.test.js` |
| **DB** | Databanken (AJ1-S1 — Relationeel model, SQL, 3NF, ERD) | `src/content/begrippen/`, `src/content/errors/` (SQL constraint & syntax errors), `src/content/cross-course/` (ERD vs. UML & Rosetta Stone SQL) | `src/schemas/begrip.schema.json`, `src/schemas/error.schema.json` (`courses` enum `DB`), `tests/*.test.js` |
| **SO1** | Software Ontwerp 1 (AJ1-S1 — Analyse, Use Cases, INVEST/Gherkin, UML Klassendiagrammen) | `src/content/begrippen/`, `src/content/cross-course/` (ERD vs. UML cheatsheet & naamgevingsconventies), `docs/use_cases_en_user_stories.md` | `src/schemas/begrip.schema.json` (`courses` enum `SO1`), `tests/*.test.js` |
| **WEB1** | Web 1 (AJ1-S1 — Semantische HTML5, Moderne CSS3, Basis JavaScript DOM) | `src/content/begrippen/`, `src/content/errors/` (Browser console & DOM errors), `src/content/cross-course/` (Rosetta Stone JS), `src/content/starter-kits/` (AJ1-S1) | `src/schemas/begrip.schema.json`, `src/schemas/error.schema.json` (`courses` enum `WEB1`), `tests/*.test.js` |
| **PG1** | Programmeren Gevorderd 1 (AJ1-S2 — OOP in C#, overerving, interfaces, collecties, unit testing) | `src/content/begrippen/`, `src/content/errors/` (OOP & xUnit runtime/compile errors), `src/content/cross-course/` (ERD vs. UML naar C#), `src/content/starter-kits/` (AJ1-S2) | `src/schemas/begrip.schema.json`, `src/schemas/error.schema.json` (`courses` enum `PG1`), `tests/*.test.js` |
| **DW2** | Digitale Werkomgeving 2 (AJ1-S2 — Geavanceerde Git branching, CI/CD, linting, automatisatie) | `src/content/begrippen/`, `src/content/errors/` (Merge conflicts, pipeline errors), `src/content/starter-kits/` (AJ1-S2), `docs/werkwijzers/` | `src/schemas/begrip.schema.json`, `src/schemas/error.schema.json` (`courses` enum `DW2`), `tests/*.test.js` |
| **SO2** | Software Ontwerp 2 (AJ1-S2 — Meerlagenarchitectuur, C4-model, ontwerpprincipes) | `src/content/begrippen/`, `src/content/cross-course/` (Architectuur & ERD vs. UML), `docs/c4_architectuur_en_datamodel.md` | `src/schemas/begrip.schema.json` (`courses` enum `SO2`), `tests/*.test.js` |
| **WEB2** | Web 2 (AJ1-S2 — Asynchroon JS/TS, Fetch API, REST consumptie, SPA state) | `src/content/begrippen/`, `src/content/errors/` (CORS, HTTP 4xx/5xx, Promise/async errors), `src/content/cross-course/` (Rosetta Stone TS/JS), `src/content/starter-kits/` (AJ1-S2) | `src/schemas/begrip.schema.json`, `src/schemas/error.schema.json` (`courses` enum `WEB2`), `tests/*.test.js` |
| **PG2** | Programmeren Gevorderd 2 (AJ2 — ASP.NET Core Web API, EF Core, Async/Await, Dependency Injection) | `src/content/begrippen/`, `src/content/errors/` (EF Core, DI & API exceptions), `src/content/cross-course/`, `src/content/starter-kits/` (AJ2) | `src/schemas/begrip.schema.json`, `src/schemas/error.schema.json` (`courses` enum `PG2`), `tests/*.test.js` |
| **WEB3** | Web 3 (AJ2 — Full-stack moderne webframeworks, React/TypeScript authenticatie) | `src/content/begrippen/`, `src/content/errors/` (Component state, hydration & build errors), `src/content/starter-kits/` (AJ2) | `src/schemas/begrip.schema.json`, `src/schemas/error.schema.json` (`courses` enum `WEB3`), `tests/*.test.js` |
| **CLOUD** | Cloudontwikkeling (AJ2 — Docker containers, Azure Cloud, Key Vault, stateless deployment) | `src/content/begrippen/`, `src/content/errors/` (Docker build/network & cloud deployment errors), `src/content/starter-kits/` (AJ2) | `src/schemas/begrip.schema.json`, `src/schemas/error.schema.json` (`courses` enum `CLOUD`), `tests/*.test.js` |
| **WPP** | Werkplekproject (AJ2 — Integratie van alle vakken volgens Vertical Slices & Docs-as-Code) | `src/content/cross-course/`, `src/content/starter-kits/` (AJ2), `docs/` & `docs/werkwijzers/` | `src/schemas/begrip.schema.json`, `src/schemas/error.schema.json` (`courses` enum `WPP`), `tests/*.test.js` |
| **CORE-SSG** | VitePress Zoek- & Navigatieplatform (UC1–UC6) | `src/.vitepress/config.mts`, `src/content/**/*.md`, `package.json` | `npm test` (`node --test tests/**/*.test.js`) & `npm run docs:build` (`vitepress build src`) |
