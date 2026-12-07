---
type: werkwijzer
slug: "git-github-handboek"
titel: "Handboek: Van start met Git & GitHub"
vak: "ALGEMEEN"
semester: "SEM1"
gerelateerde_vakken: ["PRGB", "PRG1", "WEB1"]
tags: ["git", "github", "continuous-integration", "gitflow", "github-actions", "beginners"]
---

# Handboek: Van start met Git & GitHub

Volledige stapsgewijze beginnersgids voor **Continuous Integration Basics**, **Git** en **GitHub** binnen het Graduaat Programmeren aan HoGent. Voor een snel commandospiekbriefje, zie de [Git & GitHub Quick-Reference Cheat Sheet](/content/cheatsheets/algemeen/git-github).

---

## Deel 1: Van start met GitHub & Git

### 1.1 Inleiding

Als developer zijn we steeds gedreven om de best mogelijke applicaties op te leveren met een minimum aan extra handmatig werk. Applicaties evolueren echter snel in complexiteit. Een van de beste manieren om kwaliteit en productiviteit te verhogen, is het automatiseren van builds en testen via **Continuous Integration (CI)** op basis van **Git** en **GitHub**.

### 1.2 Wat is Continuous Integration (CI)?

**Continuous Integration** is een softwareontwikkelingspraktijk waarbij teamleden regelmatig (vaak minstens dagelijks) hun werk integreren in een gedeelde repository. Elke integratie wordt automatisch gecontroleerd door een build en geautomatiseerde testen om integratiefouten zo snel mogelijk op te sporen (*fail-fast* principe).

```text
Developer 1 --+
              | (1. Push)
              v
      [Source Control] --(2. Fetch)--> [CI Server] --> [3. Build] --> [4. Test] --> [5. Feedback]
              ^
              | (1. Push)
Developer 2 --+
```

**Voordelen van CI:**
- Kleinere, beheersbare wijzigingen in de code.
- Snelle isolatie en oplossing van fouten.
- Hogere betrouwbaarheid van testen en snellere feedback voor het hele team.
- Minder repetitief handwerk en lagere kans op menselijke fouten.

### 1.3 Continuous Integration vs. Delivery vs. Deployment

- **Continuous Integration (CI):** Code wordt frequent samengevoegd, automatisch gebuild en getest (Unit Tests).
- **Continuous Delivery (CD):** Gevalideerde code wordt verpakt als release-ready artefact en doorloopt bijkomende integratie- en acceptatietesten; de uitrol naar productie gebeurt met één handmatige goedkeuring.
- **Continuous Deployment:** Elke wijziging die alle geautomatiseerde testen doorstaat, wordt **automatisch** in productie gezet.

| Fase | Code | Build | Integrate | Test | Release | Deploy | Operate |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Continuous Integration** | **Ja** | **Ja** | **Ja** | **Ja** | Nee | Nee | Nee |
| **Continuous Delivery** | **Ja** | **Ja** | **Ja** | **Ja** | **Ja** | Nee | Nee |
| **Continuous Deployment** | **Ja** | **Ja** | **Ja** | **Ja** | **Ja** | **Ja** | Nee |
| **DevOps** | **Ja** | **Ja** | **Ja** | **Ja** | **Ja** | **Ja** | **Ja** |

### 1.4 GitHub Setup

1. Surf naar [github.com](https://github.com/) en klik op **Sign up**.
2. Registreer met je HoGent-studentenadres (`voornaam.naam@student.hogent.be`).
3. Kies een sterk wachtwoord, een duidelijke gebruikersnaam en bevestig je e-mailadres.
4. Stel onder **Settings → Profile** je **Name** (Voornaam + Familienaam) en geverifieerde `@student.hogent.be` adres in.
5. Optioneel: vraag gratis developertools aan via het [GitHub Student Developer Pack](https://education.github.com/pack#offers).

### 1.5 Wat is Git?

**Git** is een **gedistribueerd versiebeheerssysteem (DVCS)**, oorspronkelijk ontwikkeld door Linus Torvalds. In tegenstelling tot centrale systemen (zoals SVN of TFS) commit je eerst naar een **lokale kopie** van de repository. Je kan dus ook offline werken en later synchroniseren met GitHub.

**Kernprincipes:**
- Gedistribueerde versiecontrole (lokaal én remote).
- Houdt nauwkeurig bij *wie* *wat* en *wanneer* wijzigde.
- Neemt bij elke **commit** een volledige **snapshot** (identificeerbaar via een 40-tekens **SHA-1 hash**, bv. `24b9da65`).
- Bestanden moeten eerst **gestaged** worden voordat je ze commit.

### 1.6 Git Installatie & Verplichte Configuratie

Download Git via [git-scm.com](https://git-scm.com/). Aanbevolen opties tijdens de Windows-installatie:
- **Windows Explorer integration:** `Git Bash Here` aanvinken.
- **Default editor:** **Visual Studio Code** (in plaats van Vim).
- **Initial branch name:** `main` (zodat lokaal en GitHub overeenkomen).
- **Credential helper:** **Git Credential Manager** aangevinkt laten.

Open daarna **Git Bash** en stel je identiteit eenmalig in:

```bash
git config --global user.name "Voornaam Achternaam"
git config --global user.email "voornaam.naam@student.hogent.be"
git config --global init.defaultBranch main
git config --global core.ignoreCase true
```

### 1.7 Lokale Repository & De 3 Toestanden

Bestanden in een Git-project bevinden zich steeds in een van drie toestanden:
1. **Modified (Working Directory):** Bestand gewijzigd op schijf, nog niet gestaged.
2. **Staged (Staging Area / Index):** Klaargezet voor de volgende commit via `git add`.
3. **Committed (Git Directory / `.git`):** Veilig opgeslagen snapshot in de lokale database.

```text
[Working Directory] --(git add)--> [Staging Area] --(git commit)--> [Git Repository (.git)]
        ^                                                                     |
        +---------------------------(git checkout / switch)-------------------+
```

```bash
# 1. Initialiseer een lokale repository
git init
ls -a                       # Toont ook de verborgen .git/ map

# 2. Bestanden stagen
git status                  # Toont 'Untracked' en 'Modified' bestanden
git add index.html          # Stage een specifiek bestand
git add .                   # Stage alle wijzigingen in de huidige map

# 3. Committen & geschiedenis bekijken
git commit -m "Add initial homepage structure"
git log --oneline

# 4. Een bestand terug uit staging halen (unstagen)
git restore --staged index.html
```

---

## Deel 2: Remotes, Commit-conventies & `.gitignore`

### 2.1 Werken met Remote Repositories (`origin`)

**Opgelet:** **Git is niet gelijk aan GitHub.** Git is de lokale versiebeheersoftware; **GitHub** is een online platform (remote host) gebouwd rond Git met extra functies zoals Pull Requests, Issues, Wiki's en Actions.

```bash
# Bestaande repository clonen van GitHub
git clone https://github.com/<gebruikersnaam>/<repo-naam>.git

# Bestaande lokale repo koppelen aan een nieuwe lege GitHub-repo
git remote add origin https://github.com/<gebruikersnaam>/<repo-naam>.git
git remote -v
git push -u origin main     # Eerste push + instellen upstream tracking

# Dagelijks synchroniseren
git pull                    # Haalt wijzigingen op (fetch) en voegt ze samen (merge)
git push                    # Stuurt lokale commits naar origin
```

### 2.2 Conventies voor Commit Messages

Test elke commit-titel met de zin: *"If applied, this commit will **[jouw titel]**"*

1. Schrijf in het **Engels**.
2. Beperk de titel tot **max. 50 karakters** (harde limiet 72).
3. Begin met een **hoofdletter** (of Conventional Commits prefix) en **eindig zonder punt**.
4. Gebruik de **gebiedende wijs** (*imperatief*).

| Goed (Gebiedende wijs) | Fout (Verleden tijd / onduidelijk) |
| :--- | :--- |
| `Refactor subsystem X for readability` | `Fixed bug with Y` |
| `Update getting started documentation` | `Changing behavior of X` |
| `Remove deprecated methods` | `More fixes for broken stuff` |
| `Fix typo in user guide` | `Added stuff.` |

### 2.3 `.gitignore`

Plaats één `.gitignore`-bestand in de **root** van je repository (naast `.git/`, zonder `.txt`-extensie) zodat build-mappen en geheimen nooit in Git belanden:

```text
# Commentaar begint met #
mijnDocumentatie.pdf        # Specifiek bestand negeren
bin/                        # Volledige map negeren (eindigen met /)
obj/
node_modules/
.env                        # Geheimen nooit committen
*.pdf                       # Wildcard voor extensie
!docs.pdf                   # Uitzondering met uitroepteken (!)
```

---

## Deel 3: Branches & Gitflow

Een **branch** is een onafhankelijk ontwikkelingspad zodat je aan een feature kan werken zonder de stabiele hoofdcode (`main`) te breken. Gebruik altijd **kebab-case** voor branch-namen:

| Goed (kebab-case) | Fout |
| :--- | :--- |
| `feature/login-screen` | `MyNewFeature` |
| `feature/refactor-email-service` | `refactorEmailService` |
| `hotfix/1.3.1-null-check` | `Hotfix 1.3.1` |

### Gitflow Overzicht

```text
main        o-----------------------------------------o------------------o (v1.0.1)
             \                                       / \                /
dev           o-------o---------------o-------------o---o--------------o
                       \             / \           /     \
feature/login           o-----o-----o   \         /       \
                                         \       /         hotfix/1.0.1
release/1.0                               o-----o (v1.0)
```

- **`main`:** Bevat enkel stabiele, *production-ready* code.
- **`dev`:** Dagelijkse integratiebranch waar afgewerkte features samenkomen.
- **`feature/...`:** Aftakken van `dev` → mergen in `dev`.
- **`release/...`:** Aftakken van `dev` → mergen in `main` (met `git tag`) én terug in `dev`.
- **`hotfix/...`:** Aftakken van `main` → mergen in `main` (met `git tag`) én in `dev` (of de open `release/`-branch).

```bash
# Feature branch aanmaken vanaf dev
git checkout -b feature/login-screen dev

# Na afwerking mergen in dev en opruimen
git checkout dev
git merge feature/login-screen
git branch -d feature/login-screen
git push origin --delete feature/login-screen
```

---

## Deel 4: Merge Conflicten, Merge-types & Pull Requests

### 4.1 Merge Conflicten oplossen in VS Code

Wanneer twee branches **exact dezelfde regels** in hetzelfde bestand anders aanpassen, markeert Git het conflict:

```html
<<<<<<< HEAD (Current Change)
<h2>Info page</h2>
<p>Our info</p>
=======
<h3>Info page</h3>
>>>>>>> feature/update-index (Incoming Change)
```

In Visual Studio Code kies je uit **Accept Current Change**, **Accept Incoming Change**, **Accept Both Changes** of **Compare Changes**. Verwijder alle conflictmarkers, sla op en rond af:

```bash
git add info.html
git commit
```

### 4.2 Fast-Forward vs. 3-Way Merge

- **Fast-Forward Merge:** De doelbranch is niet gewijzigd sinds het aftakken; Git schuift de pointer recht vooruit zonder aparte merge-commit.
- **3-Way Merge:** Beide branches kregen parallelle commits; Git maakt een nieuwe merge-commit (dit geeft enkel een conflict als *dezelfde regels* aangepast zijn).

### 4.3 Pull Requests op GitHub

Een **Pull Request (PR)** vraagt om een *compare*-branch samen te voegen in een *base*-branch zodat teamgenoten via **Files changed** code review kunnen doen (*Comment*, *Approve* of *Request Changes*).

**Opgelet:** Werk nooit met zowel een `master`- als een `main`-branch in dezelfde repository. Kies één standaard branch (`main`).

---

## Deel 5: GitHub Samenwerkingsfuncties

- **Watch / Star / Fork:** Volg meldingen (*Watch*), bookmark projecten (*Star*) of maak een eigen kopie (*Fork*) om aan externe repositories bij te dragen.
- **Raw / Blame / History:** Bekijk de ruwe tekst van een bestand (*Raw*), zie per regel wie deze laatst wijzigde (*Blame* / `git blame`), of doorloop de volledige wijzigingsgeschiedenis (*History*).
- **Issues, Labels & Milestones:** Track bugs en taken. Gebruik `Closes #1`, `Fixes #1` of `Resolves #1` in een commit of PR om een issue automatisch te sluiten bij merge.
- **GitHub Wiki & GitHub Pages:** Ingebouwde Markdown-documentatie en gratis statische hosting (zoals deze HoGent Development Documents site).

---

## Deel 6: Fixes, IDE-integratie & GitHub Actions Intro

### 6.1 Clean Working Tree (alle lokale wijzigingen wegwerpen)

```bash
git reset               # Unstage gestagede wijzigingen
git checkout .          # Herstel gewijzigde bestanden naar laatste commit
git clean --force       # Verwijder nieuwe untracked bestanden voorgoed
```

### 6.2 `git reset` vs. `git revert` vs. `git cherry-pick`

| Commando | Effect | Wanneer gebruiken? |
| :--- | :--- | :--- |
| `git reset <hash>` | Verwijdert lokale commits, maar behoudt bestandswijzigingen | Enkel voor **niet-gepushte** lokale commits |
| `git reset --hard <hash>` | Verwijdert commits én alle lokale wijzigingen onherroepelijk | Enkel als je 100% zeker bent dat lokale wijzigingen weg mogen |
| `git revert <hash>` | Maakt een **nieuwe** commit aan die een eerdere commit omkeert | **Aanbevolen** voor reeds gepushte commits (geschiedenis blijft intact) |
| `git cherry-pick <hash>` | Kopieert één specifieke commit naar je huidige actieve branch | Wanneer een fix per ongeluk op de verkeerde branch terechtkwam |

### 6.3 Git in Visual Studio Code & Visual Studio

- **VS Code:** Open *Source Control* (`Ctrl+Shift+G`), stage bestanden met `+`, typ een commit message, bevestig en klik op **Sync / Push**.
- **Visual Studio:** Open het venster **Git Changes**, stage via `+`, klik op **Commit Staged** en gebruik de **Push**- of **Pull**-knop.

### 6.4 Introductie tot GitHub Actions

Met **GitHub Actions** draaien builds en testen automatisch bij elke `push` of `pull_request` op basis van een YAML-bestand onder `.github/workflows/`.

1. Open het tabblad **Actions** op GitHub en kies een starter-workflow (bv. **.NET** of **Node.js**).
2. Commit het aangemaakte `.github/workflows/*.yml`-bestand naar je repository.
3. Bij elke push toont GitHub de status (**Geslaagd** wanneer build en testen slagen, of **Gefaald** met het exacte bestand en regelnummer bij een compilatie- of testfout).
4. Haal lokaal altijd eerst `git pull` binnen om de map `.github/` in je werkmap te synchroniseren voordat je verder werkt.
