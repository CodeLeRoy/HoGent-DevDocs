# Van start met GitHub & Git

### Continuous Integration Basics — Graduaat in het Programmeren

![Graduaat Programmeren](https://img.shields.io/badge/Graduaat-Programmeren-181717?style=for-the-badge) ![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white) ![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white) ![CI Basics](https://img.shields.io/badge/CI-Basics-2ea44f?style=for-the-badge&logo=githubactions&logoColor=white)


---

## Inhoudsopgave

* [Deel 1: Van start met GitHub & Git](#deel-1-van-start-met-github--git)
  * [1. Inleiding](#1-inleiding)
  * [2. Wat is Continuous Integration?](#2-wat-is-continuous-integration)
  * [3. Continuous Integration - Delivery - Deployment](#3-continuous-integration---delivery---deployment)
  * [4. GitHub Setup](#4-github-setup)
  * [5. Wat is Git?](#5-wat-is-git)
  * [6. Git Installatie & Configuratie](#6-git-installatie--configuratie)
  * [7. Van start met Git](#7-van-start-met-git)
  * [8. Overzicht basiscommando's](#8-overzicht-basiscommandos)
* [Deel 2: Git — Remote, Conventies & `.gitignore`](#deel-2-git--remote-conventies--gitignore)
  * [1. Werken met Remote Repositories](#1-werken-met-remote-repositories)
  * [2. Remote Repositories op GitHub](#2-remote-repositories-op-github)
  * [3. Conventies voor Commits](#3-conventies-voor-commits)
  * [4. `.gitignore`](#4-gitignore)
* [Deel 3: Git — Branches](#deel-3-git--branches)
  * [1. Branches Basis](#1-branches-basis)
  * [2. Git Branching Workflow](#2-git-branching-workflow)
  * [3. Feature Branches](#3-feature-branches)
  * [4. Release Branches](#4-release-branches)
  * [5. Hotfix Branches](#5-hotfix-branches)
  * [6. Extra eigen branches & Terugblik](#6-extra-eigen-branches--terugblik)
* [Deel 4: Git — Conflicten, Soorten Merges & Pull Requests](#deel-4-git--conflicten-soorten-merges--pull-requests)
  * [1. Merge Conflicts oplossen](#1-merge-conflicts-oplossen)
  * [2. Fast Forward vs. 3-Way Merge](#2-fast-forward-vs-3-way-merge)
  * [3. Branches & Pull Requests op GitHub](#3-branches--pull-requests-op-github)
* [Deel 5: GitHub & Friends](#deel-5-github--friends)
  * [1. GitHub Functionaliteiten](#1-github-functionaliteiten)
  * [2. Bitbucket (Atlassian)](#2-bitbucket-atlassian)
  * [3. Andere Alternatieven](#3-andere-alternatieven)
* [Deel 6: Git — Fixes, Integraties & Actions Intro](#deel-6-git--fixes-integraties--actions-intro)
  * [1. Git Fixes](#1-git-fixes)
  * [2. Git Integratie in Visual Studio (Code)](#2-git-integratie-in-visual-studio-code)
  * [3. GitHub Actions Intro](#3-github-actions-intro)

---

# Deel 1: Van start met GitHub & Git

## 1. Inleiding

Als developer zijn we steeds gedreven om voor onze klant(en) de best mogelijke applicaties op te leveren met een minimum aan extra werk. Applicaties evolueren overheen de tijd echter vaak in complexiteit. Een van de beste manieren om kwaliteit en productiviteit te verhogen, is het automatiseren van een deel van het werk via **Continuous Integration (CI)**.

In deze module maak je kennis met de bouwstenen van Continuous Integration: **Git** (distributed version control system), **GitHub** (cloud-based platform rond Git) en de basis van geautomatiseerde builds en tests.

## 2. Wat is Continuous Integration?

### 2.1 Definitie

> *"Continuous Integration is a software development practice where members of a team integrate their work frequently, usually each person integrates at least daily leading to multiple integrations per day. Each integration is verified by an automated build (including test) to detect integration errors as quickly as possible. Many teams find that this approach leads to significantly reduced integration problems and allows a team to develop cohesive software more rapidly."*
> — **Martin Fowler** ([martinfowler.com](https://www.martinfowler.com/))

**Vrije vertaling:** Continuous Integration is een softwareontwikkelingspraktijk waarbij leden van een ontwikkelteam geregeld hun werk integreren (vaak minstens dagelijks). Elke integratie wordt gecontroleerd door een automatische build van de code (inclusief testen) om integratiefouten zo snel mogelijk te detecteren.

### 2.2 Basisstappen softwareontwikkeling

Los van de gekozen methodologie doorloop je als ontwikkelaar vrijwel altijd deze stappen:

1. Haal de nodige bestanden op vanuit de source code repository.
2. Breng wijzigingen aan in de code.
3. Klik op **Build** in je IDE (en hoop dat alles compileert).
4. Ga terug naar stap 2 bij compilatiefouten.
5. Voer **Unit Tests** uit en hoop dat alle vinkjes groen kleuren.
6. Ga terug naar stap 2 als een of meerdere tests falen.
7. Refactor/wijzig je code zodat deze leesbaarder wordt en keer terug naar stap 5.
8. Push een update van je code naar de source code repository.

### 2.3 Basis Continuous Integration stappen

Continuous Integration vult bovenstaande 8 stappen aan met geautomatiseerde ondersteuning:

9. Een geautomatiseerd systeem houdt de code repository in de gaten en haalt bij updates de laatste versie op.
10. Het geautomatiseerd systeem **buildt** de code.
11. Na een succesvolle build voert het systeem alle **Unit Tests** uit.
12. Het systeem stuurt **feedback** naar de developer / het team zodat iedereen op de hoogte is van de status.

```mermaid
flowchart LR
    Dev1[Developer 1] -->|1. Check In / Push| VCS[(Source Control Server)]
    Dev2[Developer 2] -->|1. Check In / Push| VCS
    VCS -->|2. Fetch Changes| CI[CI Server]
    CI --> Build[3. Build]
    Build --> Test[4. Test]
    Test --> Status{5. Fail or Succeed}
    Status -->|6. Notify Team & Manager| Dev1
    Status -->|6. Notify Team & Manager| Dev2
```

Als een build mislukt, blokkeert het CI-systeem de voortgang naar verdere fasen. Het team ontvangt een rapport en herstelt de build met hoge prioriteit.

### 2.4 Waarom is Continuous Integration nodig?

* Kleinere, beheersbare wijzigingen in de code.
* Snelle isolatie en oplossing van fouten.
* Hogere betrouwbaarheid van testen (door kleinere wijzigingen).
* Kleinere backlog (defecten komen meteen naar boven).
* Meer transparantie en verantwoordelijkheid in het team via rapportage.
* Lagere kosten door het vermijden van repetitief werk en menselijke fouten.

## 3. Continuous Integration - Delivery - Deployment

### 3.1 Continuous

**Continuous** staat in alle drie de termen voor **automatisering** (builden, testen, valideren, verpakken, installeren). Het betekent niet dat processen non-stop draaien, maar dat elke nieuwe wijziging automatisch en snel door een **pipeline** gaat (*fail-fast* principe).

### 3.2 Continuous Integration (CI)

Afzonderlijke wijzigingen van developers worden frequent samengevoegd en gevalideerd via een automatische build en Unit Tests.

### 3.3 Continuous Delivery (CD)

De gevalideerde wijzigingen uit CI worden gecombineerd met de volledige productcode en onderworpen aan bijkomende testen om te bewijzen dat het eindresultaat **inzetbaar (release-ready)** is. Belangrijke termen hierbij:

* **Artifacts** & **Versioning**
* **Coding Metrics & Analysis**
* **Testing:** Integration, Functional en Acceptance tests

### 3.4 Continuous Deployment

Een geautomatiseerde uitbreiding op het einde van de Continuous Delivery pipeline: als alle controles slagen, wordt de release **automatisch in productie gezet** (beschikbaar gemaakt voor de klant, bv. via Staged of Blue/Green Deployment).

### 3.5 Schematische voorstelling van de verschillen

| Fase | Code | Build | Integrate | Test | Release | Deploy | Operate |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Continuous Integration** | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ |
| **Continuous Delivery** | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ |
| **Continuous Deployment** | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ |
| **DevOps** | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |

## 4. GitHub Setup

### 4.1 Account aanmaken

1. Surf naar [github.com](https://github.com/) en klik op **Sign up**.
2. Registreer met je schooladres (`voornaam.naam@student.howest.be`).
3. Kies een sterk wachtwoord en een gebruikersnaam naar keuze.
4. Voltooi de verificatie (CAPTCHA) en vul de verificatiecode uit je e-mail in.

### 4.2 Account configuratie (Verplicht)

> [!IMPORTANT]
> Ga rechtsboven via je avatar naar **Settings → Profile** en zorg ervoor dat:
> 1. Je **Name** in je *Public Profile* exact overeenkomt met je **Naam en Voornaam** volgens je inschrijving.
> 2. Je **Public email** ingesteld staat op je geverifieerde `@student.howest.be` e-mailadres. (Indien leeg: verifieer eerst je e-mailadres en vink onder *Email settings* de optie *"Keep my email address private"* uit indien nodig).

### 4.3 GitHub Student Developer Pack (Vrijblijvend)

Via [education.github.com/pack](https://education.github.com/pack#offers) kun je met je studentenaccount gratis toegang aanvragen tot tal van developertools en voordelen via **Get the Pack**.

## 5. Wat is Git?

**Git** is een **gedistribueerd versiebeheerssysteem (DVCS)**, oorspronkelijk ontwikkeld door Linus Torvalds voor de Linux-kernel.

In tegenstelling tot centrale systemen (zoals SVN of TFS), waar je steeds een verbinding met de centrale server nodig hebt, commit je bij Git eerst naar een **lokale kopie** van de repository. Je kunt dus ook offline werken en later synchroniseren met de server.

**Kernprincipes & Concepten:**

* Gedistribueerde versiecontrole (lokaal én globaal).
* Coördineert werk tussen ontwikkelaars en houdt bij *wie* *wat* wijzigde.
* Mogelijkheid om steeds terug te schakelen naar eerdere versies.
* Neemt **snapshots** van je code bij elke **commit**.
* Bestanden moeten eerst **gestaged** worden voor je ze commit.

> [!TIP]
> **In case of fire:**
> 1. `git commit`
> 2. `git push`
> 3. `git out!` 🔥

## 6. Git Installatie & Configuratie

### 6.1 Downloaden & Aanbevolen installatie-instellingen

Download Git via [git-scm.com](https://git-scm.com/). Let tijdens de Windows-installatie op deze aanbevolen opties:

* **Windows Explorer integration:** Vink zowel `Git Bash Here` als `Git GUI Here` aan.
* **Default editor:** Kies **Visual Studio Code** (in plaats van Vim). Zorg dat [VS Code](https://code.visualstudio.com/) eerst geïnstalleerd is.
* **Initial branch name:** Kies *Override the default branch name for new repositories* en vul `main` in, zodat lokaal en GitHub overeenkomen.
* **PATH environment:** Kies *Git from the command line and also from 3rd-party software* (Recommended).
* **Credential helper:** Laat **Git Credential Manager** aangevinkt zodat je niet bij elke sync opnieuw moet inloggen.
* Overige schermen mogen op de standaardwaarden blijven staan.

### 6.2 Verdere configuratie (verplicht)

Open **Git Bash** (rechtsklik → *Git Bash Here*) en stel je naam, e-mailadres en hoofdletterongevoeligheid (voor Windows) globaal in:

```bash
# Gebruikersnaam controleren en instellen
git config --global user.name
git config --global user.name "Voornaam Achternaam"

# E-mailadres controleren en instellen
git config --global user.email
git config --global user.email "voornaam.naam@student.howest.be"

# Hoofdletterongevoelig werken op Windows (voorkomt conflicten tussen test.txt en Test.txt)
git config --global core.ignoreCase true
```

## 7. Van start met Git

### 7.1 Eerste kennismaking

1. **Repository aanmaken (`git init`)**
   Maak een map (bv. `GitToepassing`) en open daar *Git Bash Here*.

   ```bash
   git status          # Geeft fout: fatal: Not a git repository
   git init            # Initialiseert een lege Git-repository (maakt verborgen .git map aan)
   ls -a               # Bash-commando om ook verborgen bestanden (.git/) te tonen
   ```

2. **Bestanden toevoegen / stagen (`git add`)**
   Maak bestanden aan (bv. `touch test01.txt` en een map `testFolder/test02.txt`).

   ```bash
   git status                  # Toont bestanden onder 'Untracked files'
   git add test01.txt          # Stage één bestand
   git add testFolder/         # Stage een volledige map
   git status                  # Toont bestanden onder 'Changes to be committed'
   ```

3. **Wijzigingen committen (`git commit`)**

   ```bash
   git commit -m "Mijn eerste commit"
   git status                  # Output: nothing to commit, working tree clean
   git log                     # Toont volledige commit-geschiedenis
   git log --oneline           # Beknopt overzicht van commits
   ```

4. **Een bestand unstagen (`git reset`)**
   Per ongeluk een bestand gestaged dat nog niet mee mocht?

   ```bash
   git reset                   # Unstaged ALLE gestagede bestanden
   git reset verkeerd.txt      # Unstaged enkel het opgegeven bestand
   ```

### 7.2 Hoe werkt Git onder de motorkap? (SHA-1 Hash)

Alles in Git krijgt een controlegetal (*checksum*) via een **SHA-1-hash** van 40 hexadecimale karakters (`0-9`, `a-f`), berekend op basis van de inhoud:

```text
24b9da6552252987aa493b52f8696cd6d3b00373
```

In de praktijk volstaat een unieke prefix van 7 tot 10 karakters (bv. `24b9da65`). Bijna alle acties in Git voegen enkel data toe aan de database in `.git/`, waardoor gecommitte data nagenoeg onmogelijk verloren gaat.

### 7.3 De drie toestanden in Git

Bestanden in een Git-project bevinden zich in een van drie toestanden:

1. **Modified (Working Directory):** Je hebt bestanden gewijzigd op schijf, maar nog niet gestaged of gecommit.
2. **Staged (Staging Area / Index):** Je hebt de huidige versie gemarkeerd om mee te nemen in de volgende commit.
3. **Committed (Git Directory / Repository):** De snapshot is veilig opgeslagen in je lokale `.git`-database.

```mermaid
flowchart LR
    WD[Working Directory] -->|git add / stage files| SA[Staging Area]
    SA -->|git commit| GD[Git Directory / Repository]
    GD -.->|git checkout| WD
```

## 8. Overzicht basiscommando's

### Git Commando's

| Commando | Beschrijving |
| :--- | :--- |
| `git --help` | Geeft een overzicht van alle Git-commando's. |
| `git config --global user.name "Naam"` | Stelt je globale Git-gebruikersnaam in (laat `"Naam"` weg om op te halen). |
| `git config --global user.email "mail@vb.com"` | Stelt je globale Git-e-mailadres in. |
| `git init` | Maakt van de huidige map een lege Git-repository. |
| `git init <MapNaam>` | Maakt een nieuwe map aan met een lege Git-repository. |
| `git status` | Controleert de status van bestanden (inclusief *untracked* en *staged* files). |
| `git add <file>` | Staget één specifiek bestand naar de Staging Area. |
| `git add .` | Staget alle gewijzigde/nieuwe bestanden in de huidige map en submappen. |
| `git add *.txt` | Staget met wildcard enkel bestanden die aan het patroon voldoen. |
| `git commit -m "Titel"` | Registreert alle gestagede bestanden als nieuwe commit met boodschap. |
| `git log` | Toont het volledige overzicht van alle commits. |
| `git log --oneline` | Toont het commit-overzicht in beknopt formaat (1 regel per commit). |

### Handige Bash Commando's

| Commando | Beschrijving |
| :--- | :--- |
| `ls` / `ls -a` | Toont bestanden in de huidige map (`-a` toont ook verborgen bestanden zoals `.git`). |
| `mkdir <MapNaam>` | Maakt een nieuwe map aan. |
| `touch <Bestand.ext>` | Maakt een nieuw leeg bestand aan. |

---

# Deel 2: Git — Remote, Conventies & `.gitignore`

## 1. Werken met Remote Repositories

Omdat Git een **Distributed Version Control System** is, bevat elke kloon de volledige versiegeschiedenis. Als een server uitvalt, kan elke lokale kopie dienen als volledige back-up (tot de laatste synchronisatie).

> [!NOTE]
> **Git ≠ GitHub:** Git is de lokale versiebeheersoftware. **GitHub** is een online platform (remote host) gebouwd *rond* Git met extra samenwerkingsfuncties zoals Pull Requests, Issues, Wiki's en Actions.

### Alternatieven voor GitHub

Naast GitHub bestaan er tal van alternatieven: **Bitbucket**, **GitLab**, **Azure DevOps / Visual Studio Online**, **SourceForge**, **Google Cloud Source Repositories**, **AWS CodeCommit**, enz.

| Aanbieder | Public Repositories | Private Repositories |
| :--- | :--- | :--- |
| **GitHub** | Ongelimiteerd, gratis | Ongelimiteerd, gratis |
| **Bitbucket (Atlassian)** | Ongelimiteerd, gratis | Gratis tot 5 gebruikers (betalend vanaf 6) |
| **Visual Studio Online** | — | Ongelimiteerd, gratis voor 5 gebruikers |

## 2. Remote Repositories op GitHub

### 2.1 Remotes bekijken en toevoegen

Een remote krijgt meestal de standaard alias **`origin`**.

```bash
# Bekijk geconfigureerde remotes
git remote -v

# Voeg een nieuwe remote toe
git remote add origin https://github.com/<gebruikersnaam>/<repo-naam>.git

# Verwijder een remote verwijzing
git remote rm origin
```

### 2.2 Nieuwe lokale repo linken en pushen

Maak op GitHub een nieuwe lege repository aan (vink *Initialize with README* en `.gitignore` **niet** aan als je al lokaal begint):

```bash
git init
touch index.html README.md
git add .
git commit -m "First commit"
git remote add origin https://github.com/<gebruikersnaam>/EersteKennismaking.git
git push -u origin master   # Of 'main' afhankelijk van je branch-naam
```

> [!TIP]
> De vlag `-u` (`--set-upstream`) koppelt je lokale branch permanent aan `origin/master` (of `origin/main`). Voortaan volstaat het korte commando `git push` of `git pull`.

### 2.3 Clonen en Synchroniseren (`clone` & `pull`)

* **Clonen:** Downloadt een volledige remote repository naar een nieuwe lokale map:
  ```bash
  git clone https://github.com/<gebruikersnaam>/EersteKennismaking.git
  ```
* **Pullen:** Haalt wijzigingen van anderen (of via GitHub zelf gemaakt) binnen in je lokale repository. `git pull` is een combinatie van `git fetch` (ophalen) + `git merge` (samenvoegen):
  ```bash
  git pull
  # Of expliciet:
  git pull origin master
  ```

### 2.4 Samenwerken (Collaborators)

Ga in je GitHub-repository naar **Settings → Collaborators (Manage access)** → **Add collaborator** en zoek teamgenoten op via gebruikersnaam, naam of e-mailadres.

### 2.5 Overzicht Remote Commando's

| Commando | Beschrijving |
| :--- | :--- |
| `git remote add origin <url>` | Koppelt een lokale repository aan een remote URL onder alias `origin`. |
| `git remote rm origin` | Verwijdert de koppeling met de remote `origin`. |
| `git push -u origin <branch>` | Pusht commits en stelt de upstream tracking branch in. |
| `git push` | Stuurt lokale commits naar de gekoppelde remote. |
| `git pull` | Haalt laatste wijzigingen op van de remote en merget ze lokaal. |
| `git clone <url>` | Maakt een volledige lokale kloon van een remote repository. |

> [!TIP]
> Oefen visueel met Git-commando's via [Visualizing Git](https://git-school.github.io/visualizing-git/).

## 3. Conventies voor Commits

> *"A commit message shows whether a developer is a good collaborator."*

Een goede commit message legt uit **waarom** iets is aangepast (de code zelf toont al *hoe*).

### 3.1 De 5 algemene afspraken voor de Titel

1. **Schrijf in het Engels** (voertaal in softwareontwikkeling).
2. **Beperk de titel tot max. 50 karakters** (harde limiet 72 karakters; anders kapt GitHub de titel af).
3. **Begin met een hoofdletter.**
4. **Eindig niet met een punt** of ander leesteken.
5. **Gebruik de gebiedende wijs (imperatief).**

Gebruik deze vuistregel om je titel te testen:
> *"If applied, this commit will **[jouw titel hier]**"*

| ✅ Goed (Gebiedende wijs) | ❌ Fout (Verleden tijd / onduidelijk) |
| :--- | :--- |
| `Refactor subsystem X for readability` | `Fixed bug with Y` |
| `Update getting started documentation` | `Changing behavior of X` |
| `Remove deprecated methods` | `More fixes for broken stuff` |
| `Fix typo in user guide` | `Added stuff.` |

### 3.2 Afspraken bij gebruik van een Body

* **Scheid titel en body met één lege regel.**
* **Wrap de body op 72 karakters** per regel.
* **Leg uit *wat* en *waarom*, niet *hoe*.**

```bash
# Enkel een titel
git commit -m "Fix typo in introduction to user guide"

# Titel + body via CLI
git commit -m "Remove portal to the underworld" -m "Apply primal spells because the spawn was too powerful. Closes #666"

# Of open je default editor (VS Code) voor uitgebreide commits
git commit
```

## 4. `.gitignore`

Met een `.gitignore`-bestand vertel je Git welke bestanden of mappen **nooit** in versiebeheer mogen worden opgenomen, zoals:

* Gevoelige configuratiebestanden (wachtwoorden, API-keys).
* Build- en IDE-mappen (bv. `.vs/`, `bin/`, `obj/` bij Visual Studio).
* Persoonlijke notities of tijdelijke bestanden.

**Locatie & Aanmaken:** Plaats één `.gitignore`-bestand in de **root** van je repository (naast de `.git/`-map, *niet* erin). Let op dat Windows er geen `.txt`-extensie achter zet (`touch .gitignore` in Git Bash voorkomt dit).

### Syntaxisregels van `.gitignore`

```gitignore
# Commentaar begint met een hash (#); lege regels worden genegeerd

# Negeer één specifiek bestand overal in de repo
mijnDocumentatie.pdf

# Negeer een volledige map (altijd eindigen met een forward slash /)
deze-folder/
bin/
obj/

# Wildcards (*) gebruiken
*.pdf
Draft/*.xlsx

# Uitzondering maken met uitroepteken (!)
*.pdf
!docs.pdf
```

---

# Deel 3: Git — Branches

## 1. Branches Basis

### 1.1 Wat en waarom?

Een **branch** is een onafhankelijk ontwikkelingspad binnen je repository. Hiermee kun je aan een nieuwe feature werken of experimenteren zonder de stabiele hoofdcode (`master`/`main`) te vervuilen of collega's te hinderen.

### 1.2 Naamgeving (kebab-case)

Gebruik altijd **kebab-case** (kleine letters gescheiden door koppeltekens `-`):

| ✅ Goed | ❌ Fout |
| :--- | :--- |
| `login-screen` | `MyNewFeature` |
| `attack-animations` | `attackAnimations` |
| `refactor-email-service` | `refactorEmailService` |

### 1.3 Basiscommando's voor Branches

| Commando | Beschrijving |
| :--- | :--- |
| `git branch` | Toont alle lokale branches (actieve branch heeft een `*`). |
| `git branch <naam>` | Maakt een nieuwe branch aan vanaf de huidige branch. |
| `git checkout <naam>` | Wisselt naar de opgegeven branch. |
| `git checkout -b <naam>` | Maakt een nieuwe branch aan én wisselt er direct naartoe. |
| `git checkout -b <naam> <bron>` | Maakt een nieuwe branch aan vertrekkend vanaf `<bron>` (bv. `dev`). |
| `git merge <branch>` | Voegt `<branch>` samen in de **huidige** actieve branch. |
| `git branch -d <naam>` | Verwijdert een lokale branch (nadat deze gemerged is). |
| `git push origin --delete <naam>` | Verwijdert de branch ook op de remote (GitHub). |

## 2. Git Branching Workflow

De cursus volgt het bekende **Gitflow**-model (gebaseerd op [nvie.com](https://nvie.com/posts/a-successful-git-branching-model/)).

```mermaid
gitGraph
    commit id: "v0.1" tag: "0.1"
    branch dev
    checkout dev
    commit id: "dev init"
    branch feature/login
    checkout feature/login
    commit id: "login UI"
    commit id: "login logic"
    checkout dev
    merge feature/login
    branch release/1.0
    checkout release/1.0
    commit id: "bump 1.0"
    commit id: "bugfix"
    checkout main
    merge release/1.0 tag: "1.0"
    checkout dev
    merge release/1.0
    checkout main
    branch hotfix/1.0.1
    commit id: "urgent fix"
    checkout main
    merge hotfix/1.0.1 tag: "1.0.1"
    checkout dev
    merge hotfix/1.0.1
```

### 2.1 De twee Hoofdbranches (oneindige levensduur)

* **`master` (of `main`):** Bevat uitsluitend stabiele, *production-ready* code. Elke merge naar `master` is een nieuwe productierelease.
* **`dev` (of `develop`):** De dagelijkse integratiebranch waar alle afgewerkte features samenkomen voor de volgende release.

### 2.2 De drie Ondersteunende Branches (beperkte levensduur)

1. **Feature branches** (`feature/...`)
2. **Release branches** (`release/...`)
3. **Hotfix branches** (`hotfix/...`)

## 3. Feature Branches

* **Aftakken van:** `dev`
* **Mergen in:** `dev`
* **Prefix:** `feature/` (bv. `feature/login-screen`, `feature/refactor-email-service`)

```bash
# Aanmaken vanaf dev
git checkout -b feature/my-feature dev

# ... werken en committen ...

# Mergen in dev en opruimen
git checkout dev
git merge feature/my-feature
git branch -d feature/my-feature
git push
git push origin --delete feature/my-feature
```

## 4. Release Branches

Dienen om een productierelease voor te bereiden (versienummer aanpassen, UAT-testen, kleine bugfixes) terwijl het team op `dev` al kan starten aan features voor de volgende release.

* **Aftakken van:** `dev`
* **Mergen in:** `master` én `dev`
* **Prefix:** `release/` (bv. `release/release-1.3`, `release/v-1.3.1`)

```bash
# 1. Aanmaken vanaf dev
git checkout -b release/release-1.3 dev
git commit -am "Bump version number to 1.3"

# 2. Afwerken: mergen in master + taggen
git checkout master
git merge release/release-1.3
git tag -a 1.3 -m "Release 1.3"

# 3. Terugmergen in dev (zodat bugfixes ook op dev staan)
git checkout dev
git merge release/release-1.3

# 4. Opruimen (oude versies blijven bereikbaar via `git checkout 1.3`)
git branch -d release/release-1.3
git push origin --delete release/release-1.3
```

## 5. Hotfix Branches

Voor dringende, ongeplande bugfixes op de huidige productieversie die niet kunnen wachten op de volgende release.

* **Aftakken van:** `master`
* **Mergen in:** `master` én `dev` *(uitzondering: bestaat er al een open `release/`-branch, merge dan in die release-branch in plaats van `dev`!)*
* **Prefix:** `hotfix/` (bv. `hotfix/hotfix-1.3.1`, `hotfix/1.2.1-data-leak`)

```bash
# 1. Aanmaken vanaf master
git checkout -b hotfix/hotfix-1.3.1 master
# ... versienummer verhogen & bug fixen ...

# 2. Mergen in master + taggen
git checkout master
git merge hotfix/hotfix-1.3.1
git tag -a 1.3.1 -m "Hotfix 1.3.1"

# 3. Mergen in dev
git checkout dev
git merge hotfix/hotfix-1.3.1

# 4. Opruimen
git branch -d hotfix/hotfix-1.3.1
git push origin --delete hotfix/hotfix-1.3.1
```

## 6. Extra eigen branches & Terugblik

Je mag altijd tijdelijke sub-branches aftakken vanaf een feature-branch om bijvoorbeeld een nieuwe NuGet-package te testen. Lukt het? Merge terug in je feature-branch. Mislukt het? Verwijder de testbranch zonder sporen.

De besproken workflow is een *best practice* die teams naar eigen noden kunnen aanpassen (bv. `production` i.p.v. `master`, of bepaalde branchtypes weglaten bij kleinere projecten).

---

# Deel 4: Git — Conflicten, Soorten Merges & Pull Requests

## 1. Merge Conflicts oplossen

Een **merge conflict** ontstaat wanneer op twee branches vanuit hetzelfde startpunt **exact dezelfde regels** in hetzelfde bestand verschillend zijn aangepast. Git kan dan niet zelf kiezen en vraagt de developer om in te grijpen.

```text
Auto-merging info.html
CONFLICT (content): Merge conflict in info.html
Automatic merge failed; fix conflicts and then commit the result.
```

In **Visual Studio Code** wordt het conflict visueel aangeduid:

```html
<<<<<<< HEAD (Current Change)
<h2>Info page</h2>
<p>Our info</p>
=======
<h3>Info page</h3>
>>>>>>> feature/update-index (Incoming Change)
```

VS Code biedt vier klikbare acties boven het conflictblok:

1. **Accept Current Change:** Behoud de versie van de huidige branch (`HEAD`).
2. **Accept Incoming Change:** Behoud de binnenkomende versie van de te mergen branch.
3. **Accept Both Changes:** Behoud beide blokken onder elkaar (pas daarna eventueel manueel aan).
4. **Compare Changes:** Opent een side-by-side diff-weergave.

Na het oplossen en opslaan rond je de merge af:

```bash
git add info.html
git commit          # Gebruik de standaard merge commit message die Git voorstelt
```

## 2. Fast Forward vs. 3-Way Merge

### 2.1 Fast-Forward Merge

Ontstaat wanneer de doelbranch (bv. `dev`) **niet veranderd is** sinds je feature-branch ervan aftakte. Git spoelt de pointer van `dev` simpelweg vooruit (*fast-forward*). Er wordt geen aparte merge-commit gemaakt.

### 2.2 3-Way Merge

Ontstaat wanneer **beide branches parallel gewijzigd zijn** sinds het aftakpunt. Git maakt een nieuwe **merge commit** (met twee parent-commits) om beide paden samen te voegen.

> [!NOTE]
> Een 3-way merge veroorzaakt **niet altijd** een conflict! Als wijzigingen in verschillende bestanden of op verschillende regels staan, voert Git de 3-way merge volledig automatisch uit (bv. via de *recursive* strategie).

## 3. Branches & Pull Requests op GitHub

### 3.1 `master` vs `main`

GitHub gebruikt standaard `main`, oudere Git-installaties soms `master`. Beiden zijn gangbaar, maar:

> [!WARNING]
> Werk **NOOIT** tegelijkertijd met zowel een `master`- als een `main`-branch in éénzelfde repository! Kies één default branch.

### 3.2 Pull Requests (PR)

Een **Pull Request** is een verzoek op GitHub om een *compare*-branch (bv. `feature/contact-form`) te mergen in een *base*-branch (bv. `dev`). Zo kunnen teamgenoten eerst een **code review** doen op de diff en feedback geven voordat de code wordt samengevoegd.

* **Merge pull request:** Aanvaardt en voert de merge uit.
* **Close pull request:** Sluit/keurt de PR af (*declinen*) zonder te mergen.

### 3.3 Conflicten in Pull Requests oplossen

Als GitHub meldt *"This branch has conflicts that must be resolved"*, zijn er twee oplossingen (die onder de motorkap exact hetzelfde doen):

1. **Lokaal oplossen (aanbevolen bij complexe conflicten):**
   Voer een **omgekeerde merge** (backmerge) uit door `dev` in je feature-branch te mergen:
   ```bash
   git checkout feature/contact-form
   git merge dev
   # Los conflicten op in VS Code
   git add index.html
   git commit
   git push
   ```
   De PR op GitHub wordt automatisch bijgewerkt en is nu conflictvrij.

2. **Online oplossen op GitHub:**
   Klik in de PR op **Resolve conflicts**, verwijder manueel de conflictmarkers (`<<<<<<<`, `=======`, `>>>>>>>`), klik op **Mark as resolved** en daarna op **Commit merge**. Vergeet lokaal daarna geen `git pull` uit te voeren op je feature-branch.

---

# Deel 5: GitHub & Friends

## 1. GitHub Functionaliteiten

### 1.1 Watch / Star / Fork

* **Watch:** Ontvang notificaties over de repository (*Not watching / Participating & @mentions*, *Releases only*, *Watching*, *Ignoring*). Gebruik `@gebruikersnaam` om iemand te vermelden (*mention*).
* **Star:** Markeer een repo als favoriet (je wordt een *Stargazer*).
* **Fork:** Maakt een eigen kopie van een publieke repository in jouw GitHub-account, zodat je er volledige rechten op hebt en bijdragen (via PR) kunt voorbereiden.

### 1.2 Commits & Bestanden in detail

Bij elke commit toont GitHub wijzigingen in groen (`+` toegevoegd) en rood (`-` verwijderd), en kun je per regel commentaar achterlaten. Bij elk bestand heb je drie handige weergaven:

* **Raw:** De pure bestandsinhoud zonder GitHub-opmaak (handig voor directe downloads via `curl`/`wget`).
* **Blame:** Toont per regel *wie* deze het laatst wijzigde en in welke commit (bestaat ook in Git CLI via `git blame <bestand>`).
* **History:** De volledige commit-geschiedenis van dat specifieke bestand.

### 1.3 Issues, Labels & Milestones

* **Issues:** Voor bugmeldingen, feature requests, taken en discussies. Elk issue krijgt een uniek nummer (`#1`, `#2`, ...).
* **Refereren in commits:** Vermeld `#1` in je commit message om de commit automatisch aan issue #1 te koppelen.
* **Automatisch sluiten via commit keywords:** Gebruik een keyword + issuenummer (voorkeur in gebiedende wijs/conventies):
  * `close`, **`closes`**, `closed`
  * `fix`, **`fixes`**, `fixed`
  * `resolve`, **`resolves`**, `resolved`
  ```bash
  git commit -m "Update secretMeeting with meeting report Closes #1"
  ```
  *(Het issue sluit automatisch zodra de commit in de default branch belandt).*
* **Assignees:** Duid aan wie aan het issue werkt.
* **Labels:** Categoriseer issues met eigen namen en kleuren (hex-codes).
* **Milestones:** Groepeer issues naar een doel of releaseversie, optioneel met een *Due date*.

### 1.4 Pull Request Reviewen (The GitHub Workflow)

Klik in een PR op **Files changed** om de review te starten:

* Vink **Viewed** aan per gecontroleerd bestand.
* Klik op een regelnummer (of sleep over meerdere regels) om feedback te geven via **Add single comment** of **Start a review**.
* Rond de review af via **Finish your review** met een van drie statussen:
  1. **Comment:** Algemene feedback zonder goed- of afkeuring.
  2. **Approve:** Goedkeuring om te mergen.
  3. **Request Changes:** Tijdelijke afkeuring; de auteur moet eerst aanpassingen pushen op de branch voordat gemerged kan worden.

### 1.5 GitHub Wiki

Een ingebouwde documentatie-omgeving op basis van Markdown. De startpagina heet altijd `Home` (niet verwijderbaar).

* **Externe links:** `<https://example.com>` of `[Linktekst](https://example.com)`
* **Interne Wiki-links:** `[[Naam Van Pagina]]` (rode link als pagina nog niet bestaat)
* **Ankerlinks binnen pagina:** `[[Klikbare tekst|Home#header-in-kebab-case]]`
* **Custom Sidebar:** Maak via *Add a custom sidebar* een eigen navigatiemenu in Markdown.

### 1.6 GitHub Pages

Gratis statische website-hosting (HTML, CSS, JS) rechtstreeks vanuit een repository.

1. Maak een repository aan met exact de naam `<jouw-github-username>.github.io`.
2. Push een `index.html` naar deze repository.
3. Je site is live op `https://<jouw-github-username>.github.io`.

## 2. Bitbucket (Atlassian)

**Bitbucket** ([bitbucket.org](https://bitbucket.org/)) is een populair alternatief dat deel uitmaakt van de **Atlassian suite**:

* **Bitbucket:** Git remote repositories & Pull Requests (inclusief *Bitbucket Pipelines* voor CI/CD met ~50 gratis buildminuten/maand).
* **Jira:** Agile projectbeheer, borden, issues en taken (gratis tot 10 gebruikers in de cloud).
* **Confluence:** Team- en projectdocumentatie.
* **Bamboo:** CI/CD build- en testserver.

> [!NOTE]
> Pull Requests, Issues en Wiki's zijn **platformspecifiek** en maken geen deel uit van Git zelf. Als je een lokale Git-repo ook naar Bitbucket pusht, gaan enkel je Git-commits en branches mee — niet je GitHub Pull Requests.

## 3. Andere Alternatieven

Naast GitHub en Bitbucket zijn er nog andere veelgebruikte Git-platformen:

* **GitLab**
* **SourceForge**
* **Launchpad**
* **Google Cloud Source Repositories**
* **AWS CodeCommit**

---

# Deel 6: Git — Fixes, Integraties & Actions Intro

## 1. Git Fixes

### 1.1 Clean Working Tree

* **Clean Working Tree:** Je werkmap komt exact overeen met de laatste commit.
* **Dirty Working Tree:** Er zijn niet-gecommitte wijzigingen aanwezig.

Wil je alle lokale, niet-gecommitte wijzigingen volledig wegwerpen en terugkeren naar een *Clean Working Tree*?

```bash
# 1. Unstage reeds gestagede wijzigingen (indien nodig)
git reset

# 2. Herstel alle gewijzigde en verwijderde bestanden naar de laatste commit
git checkout .

# 3. Verwijder ook nieuw aangemaakte (untracked) bestanden voorgoed
git clean --force
```

### 1.2 Commits ongedaan maken: `git reset` vs `git revert`

#### `git reset` (Rollback — herschrijft geschiedenis)

Verwijdert alle commits *na* de opgegeven commit-hash uit de huidige branch:

```bash
# Soft/mixed reset (standaard): verwijdert commits, maar behoudt wijzigingen in working directory
git reset d0c4ac8

# Hard reset: verwijdert zowel de commits ALS alle bestandswijzigingen onherroepelijk
git reset --hard d0c4ac8
```

> [!CAUTION]
> Gebruik `git reset` bij voorkeur **alleen voor lokale commits die nog niet gepusht zijn**. Als je al gepushte commits reset, moet je een gevaarlijke `git push --force` doen, wat de geschiedenis van je teamgenoten in de war stuurt.

#### `git revert` (Veilige manier — behoudt geschiedenis)

Maakt een **nieuwe commit** aan die precies het omgekeerde doet van de opgegeven commit. De geschiedenis blijft intact.

```bash
git revert 014644b
```

> [!TIP]
> Maak veel **kleine commits**! Dan kun je met `git revert` heel gericht één foutieve wijziging terugdraaien zonder ander werk te verliezen. Zie ook [ohshitgit.com](https://ohshitgit.com/) voor snelle oplossingen bij Git-problemen.

### 1.3 Commits overbrengen naar een andere branch (`git cherry-pick`)

Met `git cherry-pick` kopieer je één specifieke commit van een andere branch naar je **huidige actieve branch** (bv. als je op de verkeerde branch committe, of om nuttige commits uit een mislukte branch te redden).

```bash
# Ga eerst naar de doelbranch
git checkout doel-branch

# Kopieer de gewenste commit (krijgt een nieuwe SHA-1 hash; origineel blijft bestaan)
git cherry-pick af02e0b
```

## 2. Git Integratie in Visual Studio (Code)

Grafische editors maken dagelijkse acties (`clone`, `stage`, `commit`, `push`, `pull`) sneller, maar blijf de command line beheersen voor geavanceerde handelingen.

### 2.1 Git in Visual Studio Code

* **Clonen:** Open een leeg VS Code-venster → *Source Control* (`Ctrl+Shift+G`) → **Clone Repository** → plak URL.
* **Stage, Commit & Push:**
  1. Klik in *Source Control* op `+` naast een bestand (of naast *Changes*) om te stagen.
  2. Typ je commit message en klik op het vinkje (✓) om te committen.
  3. Klik op `...` → **Push** (of gebruik de **Sync**-knop linksonder in de statusbalk).
* **Documentatie:** [VS Code Version Control Docs](https://code.visualstudio.com/docs/editor/versioncontrol)

### 2.2 Git in Visual Studio

* **Clonen:** Kies op het startscherm **Clone a repository** (of klik op GitHub op *Open with Visual Studio*).
* **Stage, Commit & Push:**
  1. Open het venster **Git Changes**.
  2. Stage bestanden via `+`.
  3. Vul een commit message in en klik op **Commit Staged**.
  4. Klik rechtsboven op het **Push-pijltje** (↑) om te pushen, of het **Pull-pijltje** (↓) om binnen te halen.
* **Documentatie:** [Git with Visual Studio Docs](https://docs.microsoft.com/en-us/visualstudio/version-control/git-with-visual-studio)

## 3. GitHub Actions Intro

Met **GitHub Actions** automatiseer je controles (Continuous Integration) bij elke push of pull request, zoals het automatisch compileren van een `.NET`-solution, uitvoeren van Unit Tests of HTML-validatie.

### Basisworkflow voor een `.NET`-project

1. **Configureren:** Open het tabblad **Actions** in je GitHub-repository, zoek de voorgestelde workflow **.NET** en klik op **Configure**.
2. **Committen:** Klik op **Start commit → Commit new file**. Dit voegt een YAML-configuratiebestand toe in de map `.github/workflows/dotnet.yml` en triggert meteen de eerste run.
3. **Resultaten bekijken:** In het tabblad **Actions** zie je een groen vinkje (✅) als `dotnet build` slaagt, of een rood kruisje (❌) als de build faalt (bv. door een vergeten `;` in C#).
4. **Snelle feedback:** Bij een fout toont GitHub Actions exact op welke regel de compilatie faalt en stuurt een e-mailnotificatie. Zodra je de fix lokaal aanbrengt, commit en pusht *(vergeet niet eerst `git pull` te doen om de `.github`-map binnen te halen)*, draait de Action opnieuw en kleurt de status weer groen.

---

*Howest Hogeschool — Graduaat in het Programmeren — Continuous Integration Basics*