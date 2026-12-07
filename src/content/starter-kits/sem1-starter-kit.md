---
title: "Starter-Kit Semester 1 (SEM1)"
description: "Opstartgids voor Semester 1 (PRGB, DW1, DB, SO1, WEB1): tooling-checklist, mappenstructuren, standaard .gitignore en veelvoorkomende opstartfouten."
---

# Starter-Kit Semester 1 (`SEM1`)

**Opleidingsonderdelen:** `PRGB` (Programmeren Basis), `DW1` (Datacommunicatie & Werkomgeving 1), `DB` (Databanken), `SO1` (Softwareontwerp 1) en `WEB1` (Webontwikkeling 1).

---

## 1. Tooling & Environment Checklist

Controleer in week 1 of deze tools geïnstalleerd en up-to-date zijn:

- [ ] **IDE voor C# (`PRGB` / `SO1`):**
  - **Visual Studio 2022/2026 Community** met de workload *.NET desktop development*, **of**
  - **VS Code** met de extensie **C# Dev Kit**.
- [ ] **.NET SDK:** Controleer in een terminal met `dotnet --info` dat de nieuwste vereiste .NET SDK geïnstalleerd is.
- [ ] **Databanken (`DB`):**
  - Lokale SQL-server (**MySQL / MariaDB**, **PostgreSQL** of **SQLite** afhankelijk van het labo).
  - **[DBeaver](/content/begrippen/db/dbeaver)** (of MySQL Workbench) als universele SQL-client om schema's en queries te testen.
- [ ] **Werkomgeving & CLI (`DW1`):**
  - **Git** (met Git Bash op Windows) en **[WSL](/content/begrippen/dw1/wsl)** (Ubuntu) voor Linux- en Bash-opdrachten.
- [ ] **Webontwikkeling (`WEB1`):**
  - **VS Code** met *Live Server* (of vergelijkbare preview-extensie) en een moderne browser (Chrome / Edge / Firefox) met **DevTools** (`F12`).
- [ ] **Modellering (`SO1`):**
  - Tool voor [ERD](/content/begrippen/so1/erd)- en [UML-klassendiagrammen](/content/begrippen/so1/klassendiagram) (bijv. draw.io / diagrams.net of Mermaid in Markdown).

---

## 2. Aanbevolen Folderstructuur

Vermijd spaties en speciale tekens in projectpaden (bijv. gebruik `C:\Users\<naam>\source\repos\prgb-labo01` in plaats van `OneDrive\School 2026\Labo 1!`). Zie ook [padfouten met spaties in de CLI](/content/errors/dw1/dw1-cli-path-space-syntax-error).

### A. C# Console-applicatie (`PRGB` / `SO1`)
Plaats één publieke klasse per bestand en scheid domeinmodellen netjes van logica en opstartcode:

```text
MijnConsoleApp/
├── MijnConsoleApp.sln
├── .gitignore
├── README.md
└── MijnConsoleApp/
    ├── MijnConsoleApp.csproj
    ├── Program.cs              # Enkel opstart, menu en Console I/O
    ├── Models/                 # Domeinklassen (Student.cs, Cursus.cs)
    ├── Services/               # Verwerkingslogica (BestandsBeheer.cs, ScoreBerekening.cs)
    └── Data/                   # CSV/JSON-invoerbestanden (Copy to Output Directory)
```

### B. SQL-scripts (`DB`)
Nummer je scripts in uitvoeringsvolgorde zodat je jouw volledige databank altijd herhaalbaar opnieuw kan opbouwen (zie [CREATE TABLE](/content/begrippen/db/create-table), [Primary Key](/content/begrippen/db/primary-key) en [Foreign Key](/content/begrippen/db/foreign-key)):

```text
db-project/
├── .gitignore
├── docs/
│   └── erd.png                 # Of erd.md met diagram
└── sql/
    ├── 01_schema.sql           # DROP TABLE IF EXISTS + CREATE TABLE + constraints
    ├── 02_seed.sql             # Realistische INSERT INTO testdata
    └── 03_queries.sql          # SELECT-oefeningen, JOINs en aggregaties
```

### C. Statisch Webproject (`WEB1`)
Gebruik [semantische HTML](/content/begrippen/web1/semantic-html), een geldige [viewport meta-tag](/content/begrippen/web1/viewport-meta-tag) en altijd [relatieve paden](/content/begrippen/dw1/relatief-pad) (nooit `C:\Users\...` — zie [absoluut pad](/content/begrippen/dw1/absoluut-pad)):

```text
web1-project/
├── .gitignore
├── index.html                  # Altijd kleine letters, in de root
├── pages/
│   └── contact.html
├── css/
│   ├── reset.css               # box-sizing: border-box
│   └── style.css
├── js/
│   └── main.js
└── assets/
    ├── images/                 # Geoptimaliseerde .webp / .png / .svg
    └── fonts/
```

---

## 3. Standaard `.gitignore` voor Semester 1

Kopieer dit bestand als `.gitignore` in de root van elke Semester 1-repository:

```text
# .NET / C# build output
bin/
obj/
*.user
*.suo
*.cache

# Visual Studio & VS Code
.vs/
.vscode/
*.sln.iml

# OS-specifieke bestanden
.DS_Store
Thumbs.db
Desktop.ini

# Lokale SQLite / tijdelijke dumps
*.db
*.sqlite
*.log
```

---

## 4. Veelvoorkomende Opstartfouten (`SEM1`)

Loopt er iets mis tijdens de eerste weken? Controleer deze directe oplossingen:

- **C# (`PRGB`):**
  - Object vergeten aan te maken met `new` → [`NullReferenceException`](/content/errors/prgb/prgb-null-reference)
  - Meerdere `Main`-methodes of twee top-level statements in één project → [Meerdere entry points](/content/errors/prgb/prgb-multiple-entry-points)
  - Lokale variabele gelezen zonder beginwaarde → [Unassigned local variable](/content/errors/prgb/prgb-unassigned-local-variable)
  - Bestand blijft vergrendeld bij `StreamReader`/`StreamWriter` (vergeten `using`) → [Bestand geblokkeerd door actieve stream](/content/errors/prgb/prgb-file-locked-resource)
- **Databanken (`DB`):**
  - Verkeerde volgorde bij `DROP`/`DELETE` van gekoppelde tabellen → [Cannot delete parent row (`ERROR 1451`)](/content/errors/db/db-error-1451-cannot-delete-parent-row)
  - Syntaxisfout bij stored procedures of triggers → [Ontbrekende of onjuiste `DELIMITER` (`ERROR 1064`)](/content/errors/db/db-error-1064-syntax-delimiter)
  - Typfout in kolomnaam of vergeten tabelalias → [Unknown column (`ERROR 1054`)](/content/errors/db/db-error-1054-unknown-column)
- **Werkomgeving (`DW1`):**
  - Bash-script geweigerd → [Permission denied bij uitvoeren van Bash-script](/content/errors/dw1/dw1-bash-permission-denied)
  - Script faalt door Windows-regeleinden (`\r\n`) → [Line-ending mismatch (`CRLF` vs. `LF`)](/content/errors/dw1/dw1-enc-line-ending-mismatch)
  - Terminal breekt op een mapnaam met spaties → [Pad met spaties in CLI](/content/errors/dw1/dw1-cli-path-space-syntax-error)
- **Web (`WEB1`) & Ontwerp (`SO1`):**
  - Layout springt open door `padding` + `border` (zie [Box Model](/content/begrippen/web1/box-model)) → [Box-sizing overflow](/content/errors/web1/web1-box-sizing-overflow)
  - Media queries werken niet op mobiel → [Ontbrekende viewport meta-tag](/content/errors/web1/web1-missing-viewport-meta)
  - Rechtstreekse `M:N`-koppeling in ERD zonder tussentabel → [Rechtstreekse M:N-relatie in ERD](/content/errors/so1/so1-erd-rechtstreekse-mm-relatie)
