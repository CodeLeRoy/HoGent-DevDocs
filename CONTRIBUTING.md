# Bijdragen aan HoGent Development Documents (`CONTRIBUTING.md`)

Welkom bij **HoGent-DevDocs** (*HoGent Development Documents*), de centrale Docs-as-Code kennisbank voor het **Graduaat Programmeren (HOGENT)**. Deze handleiding legt helder uit hoe medestudenten en lectoren inhoud kunnen aanleveren, verbeteren en beoordelen.

---

## 1. Doel & Rollenverdeling

Om zowel de vakinhoudelijke kwaliteit als de stabiliteit van het platform te waarborgen, hanteren we een strikte scheiding tussen **inhoudelijke bijdragen** en **technisch platformbeheer**.

| Rol | Bevoegdheden & Scope | Status |
| :--- | :--- | :--- |
| **Medestudenten** | Mogen **uitsluitend inhoudelijke bijdragen** doen binnen `src/content/` (nieuwe begrippen, errors, cheat sheets of correcties op bestaande uitleg) via een GitHub Issue of een Pull Request vanaf een fork/branch. | **Toegestaan** (enkel `src/content/`) |
| **Medestudenten (Platformcode)** | Wijzigingen aan de website zelf (`src/.vitepress/`, Vue-componenten, styling/huisstijl, logo's in `src/public/`, `src/index.md`, `tests/`, `package.json` en `.github/`). Bugfixes of voorstellen voor de site mogen enkel gemeld worden via het *Bug Report* issue-template. | **Niet toegestaan** |
| **Lectoren** | Leveren nieuwe vakinhoud aan, werken bestaande leerstof bij en zijn verantwoordelijk voor de **inhoudelijke review en goedkeuring (`Approve`)** van studentbijdragen voor hun opleidingsonderdeel. | **Vereist** voor inhoudelijke goedkeuring |
| **Maintainers (`@CodeLeRoy`)** | Bewaken de VitePress-architectuur, HOGENT-huisstijl, validatietests, CI/CD-pipelines en voeren de uiteindelijke merge naar `main` uit na goedkeuring van een lector. | **Vereist** voor platformbeheer & merge |

### Overzicht van toegestane mappen voor inhoudelijke bijdragen

| Map | Doel | Studentbijdragen |
| :--- | :--- | :--- |
| `src/content/begrippen/<vak>/` | Technische begrippen (A-Z) per opleidingsonderdeel | **Toegestaan** |
| `src/content/errors/<vak>/` | Veelvoorkomende foutmeldingen met oorzaak en oplossing | **Toegestaan** |
| `src/content/cheatsheets/<vak>/` | Printvriendelijke naslagwerken en commandospiekbriefjes | **Toegestaan** |
| `src/content/werkwijzers/` | Proces- en samenwerkingsgidsen (Agile, Git, workflow) | **Toegestaan** (in overleg) |
| `src/content/cross-course/` | Vakoverschrijdende vergelijkingstabellen (Rosetta Stone, ERD vs. UML) | **Toegestaan** (in overleg) |
| `src/content/starter-kits/` | Semester opstartgidsen (`SEM1`, `SEM2`, `SEM3`) | **Toegestaan** (in overleg) |
| `src/.vitepress/`, `src/public/`, `src/index.md`, `tests/`, `package.json`, `.github/` | Websitecode, thema, componenten, testen en CI-configuratie | **Niet toegestaan** |

---

## 2. Twee manieren om als student bij te dragen

### Optie A — Zonder Git (Laagdrempelig via GitHub Issues)

Heb je nog geen ervaring met Git of wil je snel een ontbrekend begrip, foutmelding of correctie doorgeven? Gebruik de gestructureerde formulieren op [GitHub Issues](https://github.com/CodeLeRoy/HoGent-DevDocs/issues/new/choose):

| Issue Template | Prefix & Label | Wanneer gebruiken? |
| :--- | :--- | :--- |
| **Nieuw Begrip aanvragen of aanleveren** | `[DOC]` (`documentation`, `begrip`) | Je mist een term in de Begrippenlijst (A-Z) of wil direct een uitleg en voorbeeld voorstellen. |
| **Nieuwe Error melden** | `[DOC]` (`documentation`, `error`) | Je liep tijdens een labo of project vast op een terugkerende foutmelding en wil de oorzaak en oplossing delen. |
| **Nieuwe Bijdrage Voorstellen** | `[DOC]` (`documentation`, `triage`) | Je wil een verbetering op bestaande leerstof, een nieuwe cheat sheet of een uitbreiding voorstellen. |
| **Bug Report** | `[BUG]` (`bug`) | Je merkt een technisch probleem met de website zelf (lay-out, zoekfunctie, kapotte link of weergavefout). |
| **User Story** *(backlog)* | `[US]` (`user-story`) | Nieuwe functionaliteit met INVEST- en Gherkin-criteria (maintainers / lectoren). |
| **Refactoring** *(backlog)* | `[REF]` (`refactor`) | Structurele code- of contentverbetering zonder gedragsverandering (maintainers). |
| **Technische Taak / Chore** *(backlog)* | `[CHORE]` (`chore`) | CI/CD-workflows, dependencies en repository-configuratie (maintainers). |

### Optie B — Met Git & Pull Request (Docs-as-Code)

Werk je graag rechtstreeks volgens de Docs-as-Code workflow? Volg dan deze 4 stappen:

1. **Fork & maak een branch aan:**
   Fork de repository op GitHub (of maak als collaborator een nieuwe branch vanaf een up-to-date `main`) volgens het formaat `feat|fix|docs|refactor|chore/<nr>-korte-slug` (zonder `#` in de branchnaam; voor inhoudelijke studentbijdragen gebruik je `docs/<nr>-<vakcode>-<onderwerp>`):
   ```bash
   git checkout main
   git pull origin main
   git checkout -b docs/14-so1-polymorfisme
   ```

2. **Voeg een Markdown-bestand toe of pas bestaande inhoud aan:**
   Plaats nieuwe artikelen uitsluitend als `.md`-bestand in de juiste **lowercase** vak-submap onder `src/content/<categorie>/<vak>/` (bijvoorbeeld `src/content/begrippen/so1/polymorfisme.md` of `src/content/errors/db/db-error-1054-unknown-column.md`).
   Gebruik `kebab-case` voor bestandsnamen, laat `slug` in de frontmatter exact overeenkomen met de bestandsnaam zonder `.md`, en schrijf commits volgens `<type>(#<nr>): Engelse omschrijving in gebiedende wijs` (bijv. `docs(#14): add polymorphism concept for SO1`).

3. **Valideer lokaal (`Vereist`):**
   Installeer de dependencies eenmalig met `npm install` (of `npm ci`). Daarbij wordt automatisch de lokale Git `pre-commit` hook (`.githooks/pre-commit`) geactiveerd, die voorkomt dat lokale editor- of configuratiebestanden per ongeluk worden gecommit.
   Controleer vóór het pushen dat zowel de validatietests als de volledige VitePress-build slagen:
   ```bash
   npm test
   npm run docs:build
   ```
   `npm test` controleert automatisch alle verplichte YAML-frontmattervelden, de overeenkomst tussen `vak` en vakmap, de geldigheid van `gerelateerde_vakken` en alle interne Markdown-links.

4. **Open een Pull Request naar `main`:**
   Push je branch en open een Pull Request tegen `main` met titelformaat `[FEAT|FIX|DOC|REF|CHORE] #<nr> - Korte omschrijving` (bijv. `[DOC] #14 - Voeg begrip polymorfisme toe voor SO1`) en `Closes #<nr>` of `Fixes #<nr>` in de beschrijving. Vul de PR-checklist in en vermeld duidelijk voor welk **opleidingsonderdeel** en **semester** je bijdrage bedoeld is, zodat de juiste lector kan reviewen.

---

## 3. Verplichte Frontmatter & Schrijfrichtlijnen

Elk document in `src/content/` start met geldige **YAML-frontmatter** tussen `---`-regels. Deze metadata stuurt automatisch de zijbalk, de A-Z overzichtstabellen (`CatalogTable`), de paginabadges (`PageBadges`) en de CI-validatie aan.

### 3.1 Geldige Vakcodes & Semesternotatie

| Semestercode | Opleidingsonderdelen (lowercase submap / hoofdletter `vak`-waarde) |
| :--- | :--- |
| `SEM1` | `prgb` (`PRGB`), `dw1` (`DW1`), `db` (`DB`), `so1` (`SO1`), `web1` (`WEB1`) |
| `SEM2` | `prg1` (`PRG1`), `dw2` (`DW2`), `so2` (`SO2`), `web2` (`WEB2`) |
| `SEM3` | `prg2` (`PRG2`), `web3` (`WEB3`), `cloud` (`CLOUD`) |
| `SEM4` | Voorbereid voor opleidingsonderdelen in Semester 4 |
| *Algemeen / Project* | `project` (`PROJECT`) en `algemeen` (`ALGEMEEN`) — uitsluitend voor `cheatsheets/` en `werkwijzers/` |

**Vereist voor `gerelateerde_vakken`:** Gebruik uitsluitend officiële opleidingsonderdeelcodes (`PRGB`, `DW1`, `DB`, `SO1`, `WEB1`, `PRG1`, `DW2`, `SO2`, `WEB2`, `PRG2`, `WEB3`, `CLOUD`) waarvoor een vakmap bestaat onder `src/content/begrippen/` of `src/content/errors/`. Vrije termen zoals `"C#"` of `"SQL"` doen de CI-validatie falen.

### 3.2 Sjabloon: Nieuw Begrip (`src/content/begrippen/<vak>/<slug>.md`)

````markdown
---
type: begrip
slug: "dependency-injection"
titel: "Dependency Injection"
beginletter: "D"
vak: "PRG1"
semester: "SEM2"
gerelateerde_vakken: ["SO2", "PRG2", "CLOUD"]
tags: ["architectuur", "ioc", "testbaarheid", "csharp"]
---

# Dependency Injection

Korte, heldere definitie in mensentaal (2 tot 4 zinnen) zonder overbodig vakjargon.

### Over de vakken heen
Leg kort uit hoe dit begrip terugkomt in andere vakken (bijv. `SO2`, `PRG2` of `WEB3`).

### Codevoorbeeld
```csharp
public sealed class StudentService
{
    private readonly IStudentRepository _repository;

    public StudentService(IStudentRepository repository)
    {
        _repository = repository;
    }
}
```
````

### 3.3 Sjabloon: Nieuwe Error (`src/content/errors/<vak>/<slug>.md`)

Gebruik voor errors altijd de vaste tweedelige structuur (`## Waarom gebeurt dit?` en `## Hoe los je het meteen op?`). Deze koppen krijgen op de website automatisch semantische kleurcodering (rood voor de fouttitel, amber voor de oorzaak en groen voor de oplossing).

````markdown
---
type: error
slug: "prgb-null-reference"
foutcode: "System.NullReferenceException"
titel: "Aanroep op een object dat null is"
vak: "PRGB"
semester: "SEM1"
gerelateerde_begrippen: ["null", "object", "klasse"]
tags: ["oop", "runtime-exception", "csharp"]
---

# System.NullReferenceException: Object reference not set to an instance of an object

## Waarom gebeurt dit?
Leg helder en beknopt uit wat de oorzaak is en in welke situatie studenten deze fout meestal tegenkomen.

## Hoe los je het meteen op?
Geef de concrete oplossing met een duidelijk contrast tussen de foutieve en correcte code.

```csharp
// Fout: p is nog null, dus p.Naam gooit een NullReferenceException
Persoon? p = null;
Console.WriteLine(p.Naam);

// Correct: instantieer het object eerst met new
Persoon p = new Persoon { Naam = "Amina" };
Console.WriteLine(p.Naam);
```
````

### 3.4 Sjabloon: Cheat Sheet of Werkwijzer

- **Cheat Sheet** (`src/content/cheatsheets/<vak>/<slug>.md`):
  ```yaml
  ---
  type: cheatsheet
  slug: "onderwerp-slug"
  titel: "Titel van de Cheat Sheet"
  vak: "DB"
  semester: "SEM1"
  gerelateerde_vakken: ["DW1", "PRG2"]
  tags: ["trefwoord1", "trefwoord2"]
  ---
  ```
- **Werkwijzer** (`src/content/werkwijzers/<slug>.md`):
  ```yaml
  ---
  type: werkwijzer
  slug: "onderwerp-slug"
  titel: "Werkwijzer: Titel van de Gids"
  vak: "PROJECT"
  semester: "SEM2"
  gerelateerde_vakken: ["PRG1", "PRG2", "WEB2", "WEB3"]
  tags: ["workflow", "samenwerking"]
  ---
  ```

### 3.5 Stijl-, Technische & Privacy-richtlijnen

- **Geen emoji's of emoticons:** Gebruik nergens emoji's in titels, lijsten, tabellen of codecommentaar. Gebruik strakke tekstlabels zoals **Fout** / **Correct**, **Ja** / **Nee**, **Opgelet** of **Aanbevolen**.
- **Geen externe badge-afbeeldingen:** Gebruik geen `shields.io`-badges in Markdown; metadata wordt automatisch gerenderd door `PageBadges.vue`.
- **Vue-escaping bij generics (`Vereist`):** Plaats C#- en TypeScript-generics zoals `` `List<T>` ``, `` `Task<T>` ``, `` `DbSet<T>` `` of `` `Array<T>` `` in lopende tekst en tabellen **altijd tussen backticks**, anders interpreteert Vue ze als ongeldige HTML-tags en faalt `npm run docs:build`.
- **Taal:** Schrijf uitleg in helder Nederlands; code-identifiers, SQL/CLI-voorbeelden en commit messages mogen in het Engels staan.
- **Privacy & Security (`Vereist`):**
  - Plaats **nooit** echte persoonsgegevens (studentnamen, echte `@student.hogent.be` / `@hogent.be` adressen, telefoonnummers of studentnummers) in voorbeelden. Gebruik uitsluitend generieke placeholders zoals `voornaam.naam@student.hogent.be` of `lector@hogent.be`.
  - Plaats **nooit** echte lokale paden met je gebruikersnaam (`C:\Users\<eigen-naam>\...`), privé server-IP's, wachtwoorden, API-keys of tokens. Gebruik `C:\Users\student\...` en RFC 5737 documentatie-IP's (`203.0.113.10`).

---

## 4. Review- & Goedkeuringsproces voor Lectoren

Elke Pull Request van een student doorloopt vier vaste kwaliteitsstappen voordat de inhoud live gaat op GitHub Pages:

1. **Automatische CI-, Naamgevings- & Scope-checks (`Vereist`):**
   - De workflow **`Naming Convention Check`** (`naming-check.yml`) controleert bij elke Pull Request op `main` automatisch of de PR-titel (`[FEAT|FIX|DOC|REF|CHORE] #<nr> - ...`), de branchnaam (`feat|fix|docs|refactor|chore/<nr>-...`) en de issue-koppeling (`Closes #<nr>` / `Fixes #<nr>`) kloppen.
   - De workflow **`PR Scope Check`** (`scope-check`) controleert automatisch bij elke Pull Request van studenten/externe bijdragers dat uitsluitend `.md`-bestanden binnen `src/content/` zijn aangepast; PR's met wijzigingen buiten `src/content/` (zoals `src/.vitepress/`, `src/index.md`, `tests/`, `package.json` of `.github/`) worden automatisch geweigerd.
   - De workflow **`Docs & Schema CI`** draait automatisch `npm test` en `npm run docs:build`. Een PR met rode checks kan niet gemerged worden.
2. **Inhoudelijke goedkeuring door een lector (`Vereist`):**
   Een betrokken lector kijkt de vakinhoudelijke juistheid, helderheid en codevoorbeelden na. Bij opmerkingen geeft de lector feedback via *Request Changes* of *Comment*; wanneer alles klopt, klikt de lector op **Approve**.
3. **Merge & Automatische Publicatie:**
   Na groene CI-checks en een **Approve** van de lector voert de maintainer (`@CodeLeRoy`) een *Squash and Merge* uit naar `main`. De workflow `Deploy Docs to GitHub Pages` publiceert de vernieuwde kennisbank daarna automatisch binnen enkele minuten.
