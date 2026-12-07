---
title: "Starter-Kit Semester 2 (SEM2)"
description: "Opstartgids voor Semester 2 (PRG1, DW2, SO2, WEB2): NuGet, EF Core CLI, Git branching in team, gelaagde .NET-architectuur, .gitignore en opstartfouten."
---

# Starter-Kit Semester 2 (`SEM2`)

**Opleidingsonderdelen:** `PRG1` (Programmeren Gevorderd 1), `DW2` (Datacommunicatie & Werkomgeving 2), `SO2` (Softwareontwerp 2) en `WEB2` (Webontwikkeling 2).

---

## 1. Tooling & Environment Checklist

In Semester 2 groei je van losse oefeningen naar **meerlagenapplicaties**, **geautomatiseerde testen**, **team-Git** en **interactieve JavaScript-apps**:

- [ ] **NuGet Package Management (`PRG1` / `SO2`):**
  - Leer packages installeren via CLI (`dotnet add package ...`) of Visual Studio NuGet Package Manager (bijv. `Microsoft.Data.SqlClient`, `Microsoft.EntityFrameworkCore`, `xunit`, `Moq` / `NSubstitute`, `CommunityToolkit.Mvvm`).
- [ ] **EF Core CLI (`dotnet ef`):**
  - Installeer of update het globale EF Core-hulpprogramma voor [EF Core Migrations](/content/begrippen/prg2/ef-core-migrations):
    ```bash
    dotnet tool install --global dotnet-ef
    dotnet ef --version
    ```
- [ ] **xUnit Test Runner (`PRG1`):**
  - Controleer dat je testen zowel via de IDE Test Explorer als in de terminal met `dotnet test` kan draaien (zie [xUnit](/content/begrippen/prg1/xunit)).
- [ ] **Git Branching in Teamverband (`DW2`):**
  - Werk met feature-branches (zie [Git Branch](/content/begrippen/dw2/branch-git)), Pull Requests met code review en configureer je merge-tool in VS Code zodat je [merge conflicts](/content/begrippen/dw2/merge-conflict) gecontroleerd oplost.
- [ ] **Node.js (LTS) & npm (`WEB2`):**
  - Installeer **Node.js LTS** en verifieer in de terminal:
    ```bash
    node --version
    npm --version
    ```
- [ ] **Linux VM / Netwerktooling (`DW2`):**
  - VirtualBox / WSL + SSH-client voor serverbeheer en webhosting-oefeningen.

---

## 2. Layered Architecture Folderstructuur

In Semester 2 scheid je verantwoordelijkheden strikt via een [gelaagde architectuur](/content/begrippen/prg1/gelaagde-architectuur) met het [Repository Pattern](/content/begrippen/prg1/repository-pattern) en [Dependency Injection](/content/begrippen/prg1/dependency-injection) / [Inversion of Control](/content/begrippen/so2/inversion-of-control).

### A. Gelaagde .NET Solution (`PRG1` / `SO2`)
Afhankelijkheden wijzen altijd **naar binnen** richting `Domain`. `Domain` heeft géén verwijzing naar UI, SQL of EF Core.

```text
MijnProject/
├── MijnProject.sln
├── .gitignore
├── docs/
│   ├── architecture.md
│   ├── datamodel.md
│   └── domain.md
├── src/
│   ├── MijnProject.Domain/           # Entiteiten, domeinregels, DomainExceptions, I...Repository
│   ├── MijnProject.Application/      # Services (use cases), DTO's, interfaces (of Services/)
│   ├── MijnProject.Persistence/      # DbContext / ADO.NET repositories, Fluent API, Migrations
│   └── MijnProject.Presentation/     # WPF / MAUI (MVVM Views & ViewModels) of Console UI
└── tests/
    └── MijnProject.Tests/            # xUnit unit- en servicetesten (AAA-patroon)
```

> [!TIP]
> Bewaar database-connection strings **nooit** in Git. Lees configuratie in via [`ConfigurationBuilder`](/content/begrippen/prg1/configurationbuilder) en gebruik lokaal `dotnet user-secrets init` + `dotnet user-secrets set "ConnectionStrings:Default" "..."`.

### B. Front-end JavaScript / DOM-modulestructuur (`WEB2`)
Scheid data-toegang, state-beheer en DOM-manipulatie zodat je code overzichtelijk en onderhoudbaar blijft:

```text
web2-app/
├── .gitignore
├── package.json
├── index.html
├── css/
│   └── style.css
└── js/
    ├── main.js                       # Entry point: window.addEventListener("load", setup)
    ├── state.js                      # Centrale pagina-state & localStorage helpers
    ├── api/
    │   └── dataService.js            # async/await fetch-functies
    └── ui/
        └── renderers.js              # DOM-opbouw en event listeners
```

---

## 3. Standaard `.gitignore` voor Semester 2

Breid je Semester 1 `.gitignore` uit met `node_modules/`, lokale databases en gevoelige ontwikkelconfiguratie:

```text
# .NET / C# build output & IDE
bin/
obj/
.vs/
.vscode/
*.user
*.suo
*.cache

# Gevoelige configuratie & secrets (NOOIT committen!)
appsettings.Development.json
appsettings.Local.json
secrets.json
.env
.env.local

# Node.js / Frontend
node_modules/
npm-debug.log*
yarn-error.log*

# Lokale databases & testoutput
*.db
*.db-shm
*.db-wal
*.sqlite
TestResults/
coverage/

# OS-specifieke bestanden
.DS_Store
Thumbs.db
```

---

## 4. Veelvoorkomende Opstartfouten (`SEM2`)

- **Configuratie, ADO.NET & EF Core (`PRG1`):**
  - `appsettings.json` niet gevonden bij opstarten → [`appsettings.json` ontbreekt in `bin/Debug`](/content/errors/prg1/prg1-copy-to-output-missing)
  - SQL Server weigert lokale SSL-verbinding door ontbrekende `TrustServerCertificate=True` → [SSL/TLS-certificaatfout bij SQL Server](/content/errors/prg1/prg1-trust-server-certificate)
  - `SqlCommand` niet gekoppeld aan lopende transactie → [`SqlCommand` zonder actieve `SqlTransaction`](/content/errors/prg1/prg1-ado-transaction-unassigned)
  - EF Core migrations falen vaak door verkeerd `--project` / `--startup-project` of verkeerde `DbSet<T>`-configuratie: voer migraties altijd uit vanuit de solution-root met:
    ```bash
    dotnet ef migrations add InitialCreate --project src/MijnProject.Persistence --startup-project src/MijnProject.Presentation
    dotnet ef database update --project src/MijnProject.Persistence --startup-project src/MijnProject.Presentation
    ```
- **DI, MVVM & Desktop UI (`PRG1` / `SO2`):**
  - Service of repository vergeten te registreren in de DI-container → [Niet-geregistreerde dependency in DI](/content/errors/so2/so2-di-service-not-registered)
  - UI hertekent niet wanneer een lijst wijzigt (`List<T>` i.p.v. `ObservableCollection<T>`) → [`List<T>` vs. `ObservableCollection<T>`](/content/errors/prg1/prg1-list-vs-observablecollection)
  - Property-wijzigingen zijn niet zichtbaar in [MVVM](/content/begrippen/so2/model-view-viewmodel) → [`PropertyChanged` niet afgevuurd](/content/errors/so2/so2-ui-not-updating-propertychanged) of [ontbrekende `BindingContext`](/content/errors/so2/so2-nullreference-bindingcontext)
- **JavaScript, DOM & Async (`WEB2`):**
  - DOM aangesproken vóór het [`window load`-event](/content/begrippen/web2/window-load-event) → [`TypeError: Cannot read properties of null`](/content/errors/web2/web2-typeerror-cannot-read-null)
  - Functie meteen uitgevoerd in plaats van doorgegeven aan [`addEventListener`](/content/begrippen/web2/addeventlistener) → [Haakjes bij event listener](/content/errors/web2/web2-event-listener-parentheses)
  - Datum uit [`JSON`](/content/begrippen/web2/json) gedraagt zich als string i.p.v. `Date` → [JSON Date-serialisatie fout](/content/errors/web2/web2-json-date-serialization-typeerror)
  - Browser blokkeert API-call van een ander domein/poort → [CORS-policy blokkade](/content/errors/cloud/cloud-cors-policy-blocked)
  - Asynchrone code blokkeren met `.Result` of `.Wait()` in C# (vergeet `await` ook niet in JS!) → [Deadlock door `.Result` of `.Wait()`](/content/errors/prg2/prg2-async-sync-blocking-deadlock)
- **Git in team (`DW2`):**
  - Twee teamleden pasten dezelfde regels aan → [Merge conflict oplossen](/content/errors/dw2/dw2-git-merge-conflict)
