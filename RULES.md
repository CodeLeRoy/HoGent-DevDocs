# MASTER ARCHITECTURE & CODING RULES
*Geconsolideerde architectuur- en codeerstandaarden voor Full-Stack Softwareontwikkeling.*
*Doelstack: .NET 10 (C#), React (TypeScript) / Blazor Web App, PostgreSQL / SQL Server / Cosmos DB, Docker & Azure Cloud.*

---

## 1. PROJECTWORKFLOW, ANALYSE & DOCS AS CODE

### 1.1 Iteratief Werken in Vertical Slices
- **Geen Big-Bang Waterval:** Bouw en genereer applicaties uitsluitend in **Vertical Slices** (Walking Skeleton eerst). Elke iteratie levert één volledig werkende User Story op doorheen alle lagen: `Docs` -> `Database` -> `Domain` -> `Application/Persistence` -> `API` -> `Frontend` -> `Tests`.
- **INVEST & Gherkin Acceptatiecriteria:** Elke feature start met een User Story die voldoet aan de INVEST-criteria en getoetst wordt aan expliciete **`Given / When / Then`** scenario's (zowel happy path als foutpaden).
- **Geen Phantom Changes:** Pas enkel code aan die rechtstreeks tot de huidige taak of user story behoort.

### 1.2 Verplichte "Docs as Code" in `/docs` (Markdown + Mermaid)
Alle architectuur- en ontwerpdocumentatie leeft als Markdown (`.md`) met ingebedde **Mermaid-diagrammen** in de `/docs`-map van de Git-repository:
1. **C4-Model (`docs/architecture.md`):**
   - *Level 1 (System Context):* Systeem, gebruikersactoren en externe systemen (IdP, Open Data API's).
   - *Level 2 (Container):* Frontend SPA/Blazor, .NET 10 Web API, Database, Blob Storage en hun exacte protocollen (`HTTPS/JSON`, `TCP/SQL`).
   - *Level 3 (Component):* Interne opbouw van de API (`Controllers` -> `Services` -> `Repositories`).
2. **Datamodel (`docs/datamodel.md`):** Volledig **ERD** in Mermaid (`erDiagram`) met expliciete kardinaliteiten (`||--o{`, `}o--o{`) en opgeloste N:M-tussentabellen, genormaliseerd tot **3NF**.
3. **Domeinmodel (`docs/domain.md`):** **UML Klassendiagram** in Mermaid (`classDiagram`) met zichtbaarheid (`+`, `-`, `#`), properties, domeinmethodes en associaties (exclusief ruis van triviale constructoren).

### 1.3 Definition of Done (DoD) per Gegenereerde Feature
Code is pas klaar wanneer:
1. Alle Mermaid-diagrammen in `/docs` 100% synchroon lopen met de gebouwde code.
2. De code compileert zonder warnings en voldoet aan strikte onderhoudbaarheidseisen (korte methodes, lage cyclomatische complexiteit, geen duplicatie, strikte scheiding van verantwoordelijkheden).
3. Foutafhandeling heldere, gebruiksvriendelijke foutboodschappen oplevert (geen onverwachte crashes of ruwe stacktraces).
4. Zowel de geautomatiseerde testen (xUnit) als de manuele `Given/When/Then`-checks slagen.
5. Het project direct lokaal opstart via `docker compose up` en `dotnet run` / `yarn dev`.

---

## 2. DATABASE & PERSISTENTIE

### 2.1 Relationeel Schema & `init.sql`
- **Derde Normaalvorm (3NF):** Geen herhalende groepen, geen partiële of transitieve afhankelijkheden.
- **Idempotent DDL-Script (`database/init.sql`):** Moet foutloos herhaaldelijk uitgevoerd kunnen worden (`DROP TABLE IF EXISTS ... CASCADE;` in de juiste volgorde).
- **Naamgeving & Constraints:**
  - Consistente `snake_case` (PostgreSQL) of `PascalCase` (SQL Server).
  - Expliciet benoemde constraints: `pk_<tabel>`, `fk_<tabel>_<doeltabel>`, `uq_<tabel>_<kolom>`, `chk_<tabel>_<regel>`.
  - Dwing domeinregels ook in de DB af met `NOT NULL`, `UNIQUE`, `CHECK` (bijv. `prijs >= 0`) en `DEFAULT`.
- **Datatypes & Indexen:**
  - Gebruik **nooit** `FLOAT`/`REAL` voor geldbedragen, maar altijd `NUMERIC(10,2)` / `DECIMAL(10,2)`.
  - Maak altijd expliciete indexen (`CREATE INDEX idx_...`) aan op alle Foreign Keys en veelgebruikte zoekkolommen.
- **Seed Data (DML):** Voorzie onderaan `init.sql` realistische `INSERT INTO`-statements (min. 5–10 rijen per kerntabel) die alle relaties en randgevallen dekken.

### 2.2 Cloud Opslag Alternatieven (Cosmos DB & Blob Storage)
- **NoSQL (Cosmos DB):** Gebruik enkel voor niet-relationele documentdata. Elk item vereist een `id` en een expliciete `PartitionKey`.
- **Bestanden (Blob Storage):** Sla afbeeldingen en documenten op in **Azure Blob Storage**; bewaar in de database enkel de URL-string.

---

## 3. BACKEND ARCHITECTUUR & C# CONVENTIES (.NET 10)

### 3.1 Solution- & Mappenstructuur (Strikte Meerlagenarchitectuur)
Afhankelijkheden wijzen altijd naar binnen (richting `Domain`). Elk project heeft een strikt afgebakende verantwoordelijkheid:
- `src/shared/<Project>.Shared` (of `Contracts`): Zuivere **DTO's** (`RequestDto`, `ResponseDto` als C# `record`).
- `src/backend/<Project>.Domain`: Domein-entiteiten, Value Objects, Enums, `DomainException`-klassen en Repository-interfaces (`I...Repository`). **Bevat GEEN afhankelijkheden naar EF Core, SQL, Web of UI.**
- `src/backend/<Project>.Application`: Service-interfaces (`I...Service`), Use-Case implementaties en DTO-mapping.
- `src/backend/<Project>.Persistence`: `DbContext`, Fluent API configuraties (`IEntityTypeConfiguration<T>`), concrete Repositories en externe API-clients.
- `src/backend/<Project>.Api` (of `Presentation`): ASP.NET Core Controllers / Endpoints, Middleware en DI-registratie (`Program.cs`).
- `tests/<Project>.Tests`: xUnit testproject voor Domain-, Service- en API-integratietesten.

### 3.2 C# Coding Standards
- **Naamgeving:**
  - `PascalCase` voor Klassen, Interfaces (`I`-prefix), Methods, Properties, Enums en Namespaces. Eén publieke klasse per bestand.
  - `camelCase` voor lokale variabelen en parameters (kies namen naar *rol*, zoals `klantNaarBestellingen`, nooit naar datatype).
  - `_camelCase` (met underscore) en strikt `private` (en waar mogelijk `readonly`) voor alle interne datavelden.
- **OOP & Rijk Domeinmodel:**
  - **Fail-Fast Validatie:** Controleer alle domeinregels in constructoren en property-setters/mutatiemethodes. Gooi bij overtreding een specifieke `DomainException` (nooit een generieke `Exception`).
  - **Constructor Chaining:** Plaats constructoren bovenaan en laat ze naar één hoofdconstructor verwijzen via `: this(...)` (DRY).
  - **Collectie-Encapsulatie:** Houd interne collecties bij als `private readonly List<T> _items = new();` (of `HashSet<T>`) en stel ze naar buiten uitsluitend bloot als `IReadOnlyCollection<T>` of `IReadOnlyList<T>`, gemuteerd via domeinmethodes (`VoegToe(...)`, `Verwijder(...)`).
- **Exacte Berekeningen & Strings:**
  - Gebruik altijd `decimal` (`m`-suffix) voor financiële waarden en `MidpointRounding.AwayFromZero` bij afronding.
  - Gebruik altijd string-interpolatie (`$"..."`), `TryParse` voor onzekere conversies, `Path.Combine` voor paden en `using`-statements voor elke `IDisposable`.
- **LINQ:** Gebruik declaratieve LINQ-queries in plaats van handmatige zoeklussen; gebruik `FirstOrDefault` / `SingleOrDefault` met null-check.

### 3.3 Web API, Async/Await & EF Core
- **Async All The Way:** Alle I/O-methodes (Database, HTTP, File/Blob) zijn asynchroon (`async Task` / `async Task<T>`, met `Async`-suffix en `CancellationToken`). Gebruik **nooit** `.Result` of `.Wait()` en vermijd `async void`.
- **Geen Domain Leakage:** Controllers accepteren en retourneren **uitsluitend DTO's**.
- **REST & HTTP Status Codes:**
  - `GET`: `200 OK` of `404 Not Found`.
  - `POST`: `201 Created` (`CreatedAtAction`) of `400 Bad Request`.
  - `PUT` / `PATCH` / `DELETE`: `204 No Content`, `400 Bad Request` of `404 Not Found`.
  - Ongeauthenticeerd: `401 Unauthorized` | Onvoldoende rechten (claims/scopes): `403 Forbidden` | Rate limit bereikt: `429 Too Many Requests`.
- **EF Core Best Practices:**
  - Configureer alles via **Fluent API (`IEntityTypeConfiguration<T>`)** in de persistentielaag (geen database-attributen in `Domain`).
  - Gebruik `.AsNoTracking()` voor read-only queries en voorkom N+1 queries met `.Include()` of directe `.Select()` DTO-projectie.

---

## 4. FRONTEND ARCHITECTUUR (`src/frontend/`)

### 4.1 Algemene HTML5, CSS3 & JS/TS Basisregels
- **Semantische HTML & Toegankelijkheid:** Gebruik `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`. Elke `<img>` heeft een `alt`, elk inputveld een `<label>`. Geen inline `style="..."` of inline event-attributen.
- **Moderne CSS:** Gebruik `box-sizing: border-box`, `kebab-case` classnamen, **Flexbox** (1D) en **CSS Grid** (2D) met relatieve eenheden (`rem`, `%`, `fr`, `vh`/`vw`) voor mobile-first responsive design.
- **JavaScript / TypeScript Syntax:**
  - Gebruik **nooit** `var`; gebruik altijd `const` of `let`.
  - Gebruik altijd strikte vergelijking (`===` en `!==`).
  - Schrijf functies altijd als **arrow functions toegekend aan een `const` met een volledige block body `{ ... }`**.
  - Bij vanilla JS: start via `window.addEventListener("load", setup);`, bundel pagina-state in één `const global = { ... }` object en gebruik `localStorage` met applicatie-prefix en `JSON.stringify()` / `JSON.parse()`.

### 4.2 Spoor A: React + TypeScript (Vite)
- **Stack:** Vite + React + TypeScript (`.tsx`) + Yarn (`http://localhost:5173`).
- **Mappenstructuur onder `src/frontend/client/src`:** `components/`, `pages/`, `context/`, `hooks/`, `services/`, `types/`, `assets/`.
- **Component-Opbouw:**
  - Functionele componenten in `PascalCase` met een expliciete `interface <Naam>Props` erboven, gedestructureerde props in de signatuur en `export default`.
  - Gebruik `className` en `htmlFor` in JSX.
  - Geef bij `.map()`-lijsten altijd een unieke, stabiele `key={item.id}` mee (nooit de array-index bij dynamische lijsten).
- **State, Hooks & Data Fetching:**
  - Muteer state nooit rechtstreeks; maak altijd kopieën (`[...prev, item]`, `.map()`, `.filter()`).
  - Gebruik bij state-updates die afhangen van de vorige waarde altijd een updater-functie: `setCount((prev) => prev + 1)`.
  - Houd de dependency array van `useEffect` eerlijk en compleet en voorzie een cleanup-functie voor StrictMode.
  - Vermijd *prop drilling* door gebruik te maken van Component Composition (`children`) of React Context.
  - Beheer elke API-call met `data`, `isLoading` en `error` state.

### 4.3 Spoor B: Blazor Web App (.NET 10)
- **Structuur:** Geplaatst in `src/frontend/<Project>.Web`. Pagina's en componenten onder `Components/Pages` en `Components/Layout`.
- **Data & State:** Hergebruik de DTO-records uit `src/shared/<Project>.Shared` en communiceer via geïnjecteerde getypeerde `HttpClient`-services of Application-interfaces (`@inject`), zonder rechtstreekse database-logica in `.razor`-componenten.

---

## 5. TESTING, SECURITY, DOCKER & CLOUD DEPLOYMENT

### 5.1 Testing Pyramid (xUnit + Moq/NSubstitute)
- **Unit Tests (Basis):** Test alle domeinregels, grenswaarden en `DomainException`-worpen met `[Fact]` en `[Theory]` (`[InlineData]`) volgens het **Arrange – Act – Assert (AAA)** patroon.
- **Service Tests (Midden):** Mock repository-interfaces om servicelogica geïsoleerd te testen.
- **API / Integratie Tests (Top):** Valideer endpoints en HTTP-statuscodes via `WebApplicationFactory<Program>`.

### 5.2 Security, Containers & CI/CD
- **Zero Secrets in Git:** Geen wachtwoorden, API-keys of gevoelige connection strings in `appsettings.json`. Gebruik lokaal `dotnet user-secrets` en in productie Azure Key Vault / Environment Variables.
- **Docker:** Voorzie een `Dockerfile` en `docker-compose.yml` met gepinde, vaste Linux image-tags (geen `:latest`).
- **CI/CD & Azure:** Automatiseer build en tests via GitHub Actions (`.github/workflows/ci.yml`) en deploy stateless naar Azure App Service (Linux).