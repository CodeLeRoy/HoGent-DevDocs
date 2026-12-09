---
title: "Semester Starter-Kits"
description: "Opstartgidsen per semester (SEM1, SEM2, SEM3) met tooling-checklists, aanbevolen mappenstructuren, .gitignore-sjablonen en een Git-workflow."
search: false
---

# Semester Starter-Kits

Een goed ingerichte ontwikkelomgeving bespaart je uren zoekwerk tijdens labo's, projectweken en examens. Deze **Starter-Kits** bundelen per semester alle vereiste tools, een nette mappenstructuur, kopieerbare `.gitignore`-sjablonen en de meest voorkomende opstartfouten.

---

## Kies jouw semester

| Starter-Kit | Opleidingsonderdelen | Focus |
| :--- | :--- | :--- |
| **[Semester 1 (SEM1)](/content/starter-kits/sem1-starter-kit)** | `PRGB`, `DW1`, `DB`, `SO1`, `WEB1` | C# Console, basis SQL-scripts, ERD/UML en statische HTML/CSS. |
| **[Semester 2 (SEM2)](/content/starter-kits/sem2-starter-kit)** | `PRG1`, `DW2`, `SO2`, `WEB2` | Gelaagde .NET-architectuur, EF Core / ADO.NET, Git in teamverband en moderne JS/DOM. |
| **[Semester 3 (SEM3)](/content/starter-kits/sem3-starter-kit)** | `PRG2`, `WEB3`, `CLOUD` | Full-stack monorepo (.NET Web API + React/TypeScript), Docker Compose en Cloud/CI-CD. |

> [!TIP]
> Zoek je naast project-setup ook naamgevingsconventies of vergelijkingen tussen C#, SQL en TypeScript? Bekijk dan de sectie **[Cross-Course & Rosetta Stone](/content/cross-course/)**.

---

## Universele Git & GitHub Basis-checklist

Ongeacht het semester gebruik je in elk project [Git](/content/begrippen/dw1/git) en GitHub. Loop deze eenmalige setup- en workflowchecklist door voordat je aan je eerste commit begint.

### 1. Identiteit & authenticatie instellen
- [ ] **Git naam en e-mail instellen** (gebruik je HoGent-adres of het e-mailadres gekoppeld aan je GitHub-account):
  ```bash
  git config --global user.name "Voornaam Familienaam"
  git config --global user.email "voornaam.familienaam@student.hogent.be"
  git config --global init.defaultBranch main
  ```
- [ ] **Verbinding via SSH of HTTPS:**
  - **SSH (aanbevolen):** genereer een `ed25519`-sleutel (`ssh-keygen -t ed25519 -C "jouw@email.be"`), voeg de publieke sleutel toe aan GitHub → *Settings → SSH and GPG keys*, en test met `ssh -T git@github.com` (zie ook [SSH](/content/begrippen/dw2/ssh)).
  - **HTTPS:** gebruik de Git Credential Manager (meegeleverd met Git for Windows) zodat je veilig via je browser inlogt zonder wachtwoorden in plain text.
- [ ] **Line endings op Windows/macOS goed zetten:**
  - Windows: `git config --global core.autocrlf true`
  - macOS / Linux / WSL: `git config --global core.autocrlf input`
  - Voeg voor Bash-scripts expliciet `*.sh text eol=lf` toe in `.gitattributes` om [line-ending fouten (`CRLF` vs. `LF`)](/content/errors/dw1/dw1-enc-line-ending-mismatch) te vermijden.

### 2. `.gitignore` aanmaken vóór je eerste commit
- [ ] Plaats altijd een geschikte [`.gitignore`](/content/begrippen/dw1/gitignore) in de **root** van je repository **voordat** je `git add .` uitvoert.
- [ ] Commit **nooit** build-artefacten (`bin/`, `obj/`, `dist/`, `node_modules/`), IDE-cache (`.vs/`), lokale databases (`*.db`) of geheimen (`.env`, wachtwoorden, API-keys).
- [ ] Heb je toch per ongeluk een map zoals `bin/` of `node_modules/` gecommit? Haal ze uit Git zonder ze lokaal te verwijderen met:
  ```bash
  git rm -r --cached bin obj node_modules
  ```

### 3. Conventional Commits
Schrijf korte, duidelijke [commits](/content/begrippen/dw2/commit-git) in het formaat `<type>: <korte beschrijving>` zodat teamgenoten en lectoren meteen zien wat er veranderd is:

| Prefix | Wanneer gebruik je dit? | Voorbeeld |
| :--- | :--- | :--- |
| `feat:` | Nieuwe functionaliteit of User Story | `feat: voeg student-inschrijving endpoint toe` |
| `fix:` | Bugfix | `fix: los null-check bij lege zoekterm op` |
| `docs:` | Documentatie, README of diagrammen | `docs: werk ERD en domeinmodel bij` |
| `refactor:` | Code opschonen zonder gedragswijziging | `refactor: verplaats validatie naar domeinlaag` |
| `test:` | Toevoegen of aanpassen van xUnit/JS-testen | `test: voeg unit tests toe voor score-validatie` |
| `chore:` | Configuratie, dependencies, `.gitignore`, CI | `chore: pin postgres docker image op 16-alpine` |

### 4. Feature-Branching & Pull Requests
Werk bij groepsprojecten nooit rechtstreeks op `main` (zie [Git Branch](/content/begrippen/dw2/branch-git), [Git Flow](/content/begrippen/cloud/git-flow) en [Pull Request](/content/begrippen/dw2/pull-request)):

```bash
# 1. Start altijd vanaf een up-to-date main branch
git checkout main
git pull origin main

# 2. Maak een duidelijke feature-branch per taak
git checkout -b feat/student-overzicht

# 3. Stage en commit in kleine, logische stappen
git add src/
git commit -m "feat: toon overzicht van ingeschreven studenten"

# 4. Push je branch en open een Pull Request op GitHub
git push -u origin feat/student-overzicht
```

### Veelvoorkomende Git-opstartfouten
- [Repository niet geïnitialiseerd (`fatal: not a git repository`)](/content/errors/dw1/dw1-git-fatal-not-a-git-repo)
- [Geneste Git-repository binnen een projectmap](/content/errors/dw1/dw1-git-nested-repo)
- [Merge conflict oplossen bij samenwerken](/content/errors/dw2/dw2-git-merge-conflict)
- [Push geweigerd (`non-fast-forward`)](/content/errors/dw2/dw2-git-push-rejected-non-fast-forward)
