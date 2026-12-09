---
title: "Cross-Course & Rosetta Stone"
description: "Vakoverschrijdende gidsen, naamgevingsconventies en de brug tussen C#, SQL, TypeScript, modellering en architectuur."
search: false
---

# Cross-Course & Rosetta Stone

Tijdens het Graduaat Programmeren (AJ1 & AJ2) leer je verschillende programmeertalen, querytalen, modelleringstechnieken en frameworks in aparte opleidingsonderdelen (`PRGB`, `PRG1`, `PRG2`, `DB`, `SO1`, `SO2`, `DW1`, `DW2`, `WEB1`, `WEB2`, `WEB3`, `CLOUD`). In een echte full-stack applicatie vormen al deze technologieën **één samenhangend geheel**.

Deze sectie legt de directe verbinding tussen alle vakken, zodat je concepten niet per vak afzonderlijk hoeft te onthouden maar ziet hoe ze in elkaar klikken.

---

## Overzicht van de Cross-Course gidsen

| Gids | Focus | Betrokken vakken |
| :--- | :--- | :--- |
| **[Rosetta Stone: C# vs. SQL vs. TypeScript](/content/cross-course/rosetta-stone-csharp-sql-ts)** | Collecties, datatypes, nullability, filteren/sorteren/projecteren en asynchroon werken zij-aan-zij. | `PRGB`, `PRG1`, `PRG2`, `DB`, `WEB2`, `WEB3` |
| **[Datamodellering: ERD vs. UML vs. EF Core](/content/cross-course/erd-vs-uml-en-orm)** | Van conceptueel ERD en UML-klassendiagram naar C# Domain Entities, EF Core Fluent API en DTO's. | `DB`, `DW1`, `SO1`, `SO2`, `PRG1`, `PRG2`, `WEB3` |
| **[Request-Response Architectuur](/content/cross-course/request-response-architectuur)** | Volledige end-to-end flow: React/TypeScript-formulier naar .NET Web API, EF Core, PostgreSQL en Docker/Cloud. | `WEB2`, `WEB3`, `PRG2`, `DB`, `DW2`, `CLOUD` |

---

## Centrale Naamgeving- & Huisstijl-conventies

Elke taal en laag in een [gelaagde architectuur](/content/begrippen/prg1/gelaagde-architectuur) heeft eigen conventies. Het door elkaar halen van `PascalCase`, `camelCase` en `snake_case` is een van de meest voorkomende bronnen van bugs bij JSON-serialisatie en database-mapping.

### Overzichtstabel per technologie

| Constructie / Onderdeel | C# (`.NET`) | SQL (`PostgreSQL` / `MySQL`) | TypeScript / React / CSS |
| :--- | :--- | :--- | :--- |
| **Klassen / Entiteiten / Componenten** | `PascalCase` (`Student`, `StudentService`) — zie [Klasse](/content/begrippen/prgb/klasse) | `snake_case` meervoud of enkelvoud consistent (`studenten`, `inschrijvingen`) — zie [CREATE TABLE](/content/begrippen/db/create-table) | `PascalCase` voor React-componenten (`StudentCard.tsx`) en [JSX](/content/begrippen/web3/jsx) |
| **Interfaces & Types** | `I` + `PascalCase` (`IStudentRepository`) — zie [Interface](/content/begrippen/prgb/interface) | *n.v.t.* | `PascalCase` zonder `I`-prefix (`StudentProps`, `StudentDto`) — zie [Props](/content/begrippen/web3/props) |
| **Properties / Kolommen / Attributen** | `PascalCase` (`Voornaam`, `StudiePunten`) — zie [Property](/content/begrippen/prgb/property) | `snake_case` (`voornaam`, `studie_punten`) | `camelCase` (`voornaam`, `studiePunten`) |
| **Methodes & Functies** | `PascalCase` + `Async`-suffix voor I/O (`GetByIdAsync`) — zie [Method](/content/begrippen/prgb/method) | `snake_case` voor views/functies (`bereken_totaal`) | `camelCase` [arrow functions](/content/begrippen/web2/arrow-function) (`const fetchStudenten = async () => { ... }`) |
| **Lokale variabelen & Parameters** | `camelCase` (`studentId`, `actieveStudenten`) — zie [Variabele](/content/begrippen/prgb/variabele) | `snake_case` (`p_student_id`) | `camelCase` met `const` of [`let`](/content/begrippen/web2/let) (nooit `var`) |
| **Private velden (fields)** | `_camelCase` (`private readonly IStudentRepository _repo;`) — zie [Visibiliteit](/content/begrippen/so1/visibiliteit) | *n.v.t.* | *n.v.t.* (state via hooks of module-scope `const`) |
| **Constanten** | `PascalCase` of `UPPER_SNAKE_CASE` (`MaxStudiePunten`) | *n.v.t.* | `UPPER_SNAKE_CASE` (`API_BASE_URL`) |
| **Sleutels & Constraints** | `Id` (PK), `StudentId` (FK) | `id` (`pk_<tabel>`), `<entiteit>_id` (`fk_<tabel>_<doel>`), `uq_<tabel>_<kolom>`, `chk_<tabel>_<regel>` — zie [Primary Key](/content/begrippen/db/primary-key) & [Foreign Key](/content/begrippen/db/foreign-key) | `id`, `studentId` (gemapt via JSON) |
| **Bestandsnamen** | `PascalCase.cs` — één publieke klasse per bestand (`Student.cs`) | `snake_case.sql` (`init.sql`, `001_create_studenten.sql`) | `PascalCase.tsx` voor React-componenten of `kebab-case.ts` voor utilities/services (`student-service.ts`) |
| **HTML & CSS** | *n.v.t.* | *n.v.t.* | [Semantische HTML](/content/begrippen/web1/semantic-html) + `kebab-case` CSS-klassen (`.student-card`, `.btn-primary`) |

---

## De gouden brugregels tussen de lagen

1. **Database spreekt `snake_case`, C# spreekt `PascalCase`, JSON & TypeScript spreken `camelCase`.**
   - In **PostgreSQL** vermijd je hoofdletters in tabel- en kolomnamen zodat je nooit dubbele aanhalingstekens hoeft te gebruiken (zie ook [case-sensitivity valkuil in PostgreSQL](/content/errors/prg2/prg2-postgres-syntax-case-sensitivity)).
   - In **EF Core** koppel je C# `PascalCase`-properties via de Fluent API (`HasColumnName("voornaam")`) netjes aan SQL `snake_case`-kolommen.
   - In **ASP.NET Core Web API** zet `System.Text.Json` jouw C# `PascalCase`-DTO's **automatisch** om naar `camelCase` JSON voor de TypeScript-frontend (en omgekeerd bij model binding).

2. **Financiële waarden gebruiken nooit floating-point.**
   - Gebruik in C# altijd `decimal` (met `m`-suffix, bijv. `19.95m`), in SQL altijd `NUMERIC(10,2)` of `DECIMAL(10,2)` en nooit `FLOAT`/`REAL`.

3. **Elke laag bewaakt haar eigen verantwoordelijkheid.**
   - De **Database** dwingt data-integriteit af (`NOT NULL`, `UNIQUE`, `CHECK`, `FOREIGN KEY`).
   - Het **C# Domain** dwingt businessregels fail-fast af via constructoren en domeinmethodes.
   - De **Web API** valideert inkomende DTO's en vertaalt resultaten naar correcte HTTP-statuscodes.
   - De **Frontend** biedt directe gebruikersfeedback (formuliervalidatie) en toont laad- en fouttoestanden netjes.

---

## Volgende stappen

- Duik in de directe syntax- en conceptvertaling met de **[Rosetta Stone: C# vs. SQL vs. TypeScript](/content/cross-course/rosetta-stone-csharp-sql-ts)**.
- Zie hoe één domeinmodel vertaald wordt over alle modelleringslagen in **[ERD vs. UML vs. EF Core](/content/cross-course/erd-vs-uml-en-orm)**.
- Volg een volledig HTTP-verzoek van browser tot database in **[Request-Response Architectuur](/content/cross-course/request-response-architectuur)**.
