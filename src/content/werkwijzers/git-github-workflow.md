---
type: werkwijzer
slug: "git-github-workflow"
titel: "Werkwijzer: Git & GitHub Team Workflow"
vak: "PROJECT"
semester: "SEM2"
gerelateerde_vakken: ["PRG1", "PRG2", "WEB2", "WEB3"]
tags: ["git", "github", "pull-requests", "code-review", "branching", "merge-conflicts"]
---

# Werkwijzer: Git & GitHub Team Workflow

Standaarden, commando's en kwaliteitsregels voor versiebeheer binnen een projectteam. Kerndoel: **Merge with Confidence & Clean Main Branch**. Voor een beknopt commandospiekbriefje, zie de [Git & GitHub Quick-Reference Cheat Sheet](/content/cheatsheets/algemeen/git-github); voor de volledige naamgevingsregels van issues, branches, commits en PR's, zie de [Werkwijzer: Git & GitHub Naamgeving en Traceerbaarheid](/content/werkwijzers/naamgevingsconventies-traceerbaarheid).

---

## 1. Waarom Git & Kernbegrippen

Git is een **Distributed Version Control System (VCS)** dat wijzigingen in bestanden bijhoudt. Elke developer beschikt lokaal over de volledige codehistoriek, wat versiebeheer en samenwerking veiliger en sneller maakt.

| Zonder Git | Met Git | Waarom cruciaal in teamprojecten? |
| :--- | :--- | :--- |
| Risico op overschrijven van elkaars werk | Automatische conflict-afhandeling | **Snellere feedback loops:** Kleine, frequente commits zorgen voor kleinere Pull Requests, snellere code reviews en snellere integratie. |
| `"Final_final_v2.zip"` chaos | Duidelijke history log *(wie, wat, wanneer)* | **Volledige traceerbaarheid:** Door commits en PR's te linken aan GitHub Issues *(bv. `Closes #123`)* koppel je het *wat* aan het *waarom*. |
| Geen eenvoudige rollback of audit trail | Veilig experimenteren & directe rollback | **Veilige wijzigingen:** Branches isoleren *work-in-progress* van `main`. Mislukt een experiment, dan verwijder je de branch zonder impact op het team. |

### De 5 Basisconcepten

| Concept | Categorie | Beschrijving | Voorbeeld / Indicator |
| :--- | :--- | :--- | :--- |
| **Repository (Repo)** | `STORAGE` | De database waarin je codehistoriek wordt opgeslagen. Bestaat lokaal in `.git` en remote op GitHub (`origin`). | `.git/` |
| **Commit** | `SNAPSHOT` | Een opgeslagen momentopname van wijzigingen met een unieke hash en een boodschap die het *wat* en *waarom* uitlegt. | `a1b2c3d` |
| **Push** | `SYNC` | Het versturen van lokale commits naar de remote server. Totdat je pusht, staat je werk enkel op je eigen machine. | `git push origin main` |
| **Branch** | `ISOLATION` | Een parallelle tijdlijn om veilig aan features te werken zonder de hoofdcodebase (`main`) te beïnvloeden. | `feature/login` |
| **Tag** | `BOOKMARK` | Een benoemde wijzer naar een specifieke commit, meestal om een release-versie te markeren. | `git tag v1.0.0` |

**Tip:** Zie **Branches** als je kladruimte (*draft workspace*) en **Commits** als *Save Game*-punten.

---

## 2. Branching Strategie & Workflow Keuze

Voor studententeams is het **Feature Branch**-model de aanbevolen standaard.

| Workflow Model | Voordelen | Nadelen | Wanneer kiezen? |
| :--- | :--- | :--- | :--- |
| **Feature Branch** *(Aanbevolen)* | Code review via Pull Requests; CI-gates vóór merge; schone, traceerbare historiek; beschermt `main` | Merge conflicten bij langlevende branches; iets trager dan directe commits | **Standaardkeuze:** Klein tot middelgroot team met vaste sprintcadans. |
| **Trunk-Based** *(Gevorderd)* | Snelle integratie & feedback; minimale merge-schuld; ideaal voor CI/CD pipelines | Vereist Feature Flags en zeer sterke geautomatiseerde tests; hoger risico om `main` te breken | **Opschalen:** Hoge CI-maturiteit en dagelijkse deploys. |
| **Fork + PR** *(Extern)* | Veilig voor externe bijdragers; geen schrijfrechten op hoofdrepo nodig; strikte review gating | Overhead voor interne teams; extra sync-proces | **Extern:** Open source of bijdragers buiten het kernteam. |

### Branching Regels: Bescherm `main`

- **Protect Main Branch:** Directe pushes naar `main` zijn geblokkeerd. Wijzigingen komen **uitsluitend via Pull Requests (PR's)** binnen.
- **Quality Gates vereist:** PR's moeten slagen voor CI *(tests, build)* en minimaal 1 goedkeuring (approval) van een teamgenoot hebben.
- **Houd PR's klein:** Mik op maximaal **300 aangepaste regels code (LOC)**. Kleinere wijzigingen zijn sneller te reviewen en minder risicovol.
- **Gebruik Draft PR's:** Open vroeg een *Draft PR* om alvast feedback te krijgen op je aanpak voordat de implementatie helemaal af is.
- **Kortlevende branches:** Houd feature-branches kort (**1–2 dagen**) om complexe merge-conflicten te voorkomen.

**Fout (Anti-pattern):** *"Ik heb de nieuwe betalingsmodule lokaal getest en push deze 5 commits direct naar `main` om tijd te besparen."*
Directe pushes omzeilen de verplichte code review en CI/CD-checks. Maak altijd een aparte branch en Pull Request aan.

---

## 3. Stappenplan: Van Branch tot Merge

```text
       feature/login       o---------o---------o   (2. Feature Work: kleine atomaire commits)
                          /                     \
main  ---------o---------o-----------o-----------o (3. Merge Back: Squash & Merge PR)
             (C1)      (C2)        (C3)         (M)
                     1. Diverge
```

| Fase | Actie | Commando / Actie op GitHub |
| :--- | :--- | :--- |
| **1. Diverge** | Nieuwe feature-branch aftakken van `main` | `git switch -c feature/login` *(of `git checkout -b feature/login`)* |
| **2. Feature Work** | Code wijzigen, status bekijken, stagen & committen | `git status` → `git add .` → `git commit -m "feat: add login (#123)"` |
| **3. Push** | Branch uploaden naar remote + tracking instellen | `git push -u origin feature/login` |
| **4. Merge Back** | PR openen, review afronden & mergen | **Squash and Merge** via GitHub PR *(combineert commits tot één schone commit op `main`)* |

### De 6 Stappen in de Terminal

```bash
# 1. Select Branch (maak een nieuwe branch; commit nooit direct op main)
git branch                          # Toon huidige branches
git switch -c feature/login         # Moderne syntax (aanbevolen)
git checkout -b feature/login       # Oudere syntax

# 2. Change Code
# Bewerk bestanden in je IDE. Houd wijzigingen gefocust op een logische taak.

# 3. Stage Changes (status bekijken, toevoegen of unstagen)
git status
git add .
git restore --staged config.js      # Bestand terug uit staging halen

# 4. Commit (beschrijvende message met ticketnummer)
git commit -m "feat: add login route (#123)"

# 5. Push (stel upstream in bij eerste push)
git push -u origin feature/login

# 6. Merge (CLI fallback — geef altijd de voorkeur aan een GitHub PR)
git switch main
git merge feature/login
```

---

## 4. Commit Standaarden: Atomic & Conventional Commits

**Kernprincipe:** *"One logical change = One commit"* en *"Explain the WHAT and WHY"*.

### Waarom Atomic Commits?

- **Makkelijker terugdraaien (`revert` / `rollback`)** als er iets breekt, zonder onbedoelde neveneffecten.
- **Duidelijkere historiek** tijdens code reviews.
- **Maakt `cherry-picking` mogelijk** voor specifieke hotfixes.
- **Isoleert bugs** tot één specifieke wijziging.

### Conventional Commits & Kwaliteitscheck

Gebruik een vaste prefix (`feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, `test:`) en verwijs naar het bijbehorende issuenummer.

| Voorbeeld Commit Message | Beoordeling | Uitleg |
| :--- | :--- | :--- |
| `Fix bug` / `Update` / `WIP` | **Fout** | Veel te vaag; maakt het onmogelijk om de historiek te begrijpen of gericht terug te draaien. |
| `Fix bug in user module` | **Fout** | Te vaag: er ontbreekt context *(welke bug?)* en er is geen ticket-referentie. |
| `Login form added; fixed typo; bumped version` | **Fout** | Niet atomair: combineert ongerelateerde wijzigingen (*feature*, *fix* en *chore*) in één commit. |
| `feat: add login route (#123)` | **Goed** | Specifiek, volgt Conventional Commits, bevat één logische wijziging en linkt naar het issue. |
| `fix: resolve null pointer on checkout (#145)` | **Goed** | Beschrijft exact wat er opgelost is en koppelt direct aan het ticket. |

---

## 5. Pull Request Lifecycle, Code Reviews & Approvals

```text
+--------------+    +--------------+    +--------------+    +--------------+    +--------------+
|  1. Branch   |    |  2. Open PR  |    |  3. Checks   |    |  4. Review   |    |   5. Merge   |
|              |--->|              |--->|  [Gate: CI]  |--->| [Loop: Fdbk] |--->|              |
| feature/login|    | Title & Desc |    | Auto-assign  |    | Fix comments |    |Squash & Merge|
| Small scope  |    |  Closes #123 |    | Build & Test |    | Push -> Rerun|    |Delete Branch |
+--------------+    +--------------+    +--------------+    +--------------+    +--------------+
```

### Verplichte Quality Gates & Repository-instellingen

| Onderdeel | Vereiste / Instelling | Detail |
| :--- | :--- | :--- |
| **GitHub Actions Green** | Verplichte Status Check | Build, tests, linting en schemavalidatie zijn geslaagd. |
| **Peer Approval** | `Require 1-2 approvals` | Minimaal 1 tot 2 vereiste reviewers hebben de wijzigingen goedgekeurd. |
| **Stale Approvals** | `Dismiss on new push` | Bestaande goedkeuringen vervallen automatisch zodra er nieuwe code wordt gepusht. |
| **CODEOWNERS** | `Auto-assign experts` | Wijst automatisch de juiste domeinexperts toe als reviewer. |
| **Definition of Done** | Handmatige controle | Tests toegevoegd, documentatie bijgewerkt en acceptatiecriteria geverifieerd. |

### GitHub Code Reviews: Rollen & Etiquette

**Gouden regel:** Wees specifiek, constructief en respectvol. Beoordeel de code, niet de persoon, en bied waar mogelijk concrete alternatieven aan.

| De Auteur *(Voor Review)* | De Reviewer *(Tijdens Review)* | Team Etiquette *(Afspraken)* |
| :--- | :--- | :--- |
| **Keep it Small:** Mik op maximaal 300 regels per PR. | **Lost het het probleem op?** Implementeert de code exact de gevraagde feature of bugfix? | **Review tijdig:** Probeer binnen **24 uur** te reviewen om je team niet te blokkeren. |
| **Context is King:** Link het issue (`Closes #123`), leg uit *waarom* je iets wijzigt en voeg screenshots toe bij UI-werk. | **Tests & Dekking:** Zijn er tests toegevoegd en dekken ze ook randgevallen? | **Wees constructief:** Gebruik *"Wij"* in plaats van *"Jij"* en geef aan of een opmerking blokkerend is. |
| **Self-Review eerst:** Controleer je eigen diff op typfouten en debug-logs vóór je reviewers vraagt. | **Veiligheid & Secrets:** Geen wachtwoorden of `.env` gecommit? Input-validatie aanwezig? | **Re-review:** Auteurs beantwoorden elke thread en klikken pas op *Resolve* na het fixen. |
| **Draft PR's:** Open vroeg als *Draft* voor vroege feedback op architectuur of aanpak. | **Leesbaarheid:** Zijn namen duidelijk en is de logica goed onderhoudbaar? | **Escalatie:** Bij onenigheid bemiddelt de **Scrum Master** of een **CODEOWNER**. |

### Commentaar-types & Voorbeeld

| Type | Prefix / Status | Betekenis |
| :--- | :--- | :--- |
| **Blocking** | `MUST FIX` / *Request Changes* | Defecten, security-risico's, ontbrekende tests of ontwerpfouten. Blokkeert goedkeuring. |
| **Suggestion** | `Nit:` / *Suggested Change* | Stijl, naamgeving of kleine refactorings. Niet-blokkerend; toepasbaar met één klik in GitHub. |
| **Question** | `Question:` / *Clarify* | Vraag naar intentie of randvoorwaarden voordat je oordeelt. |

- **Slecht commentaar:** *"Dit is slecht geschreven, fix dit."*
- **Goed commentaar:** *"We missen hier input-validatie op `email`. Kunnen we een standaard validator gebruiken?"*

### Merge Strategieën

| Strategie | Werking | Wanneer gebruiken? |
| :--- | :--- | :--- |
| **Squash and Merge** *(Aanbevolen)* | Combineert alle commits uit de PR tot één enkele commit op `main`. | Standaardkeuze voor feature- en bugfix-PR's; houdt `main` overzichtelijk. |
| **Create Merge Commit** | Behoudt de volledige gedetailleerde commit-historiek van de branch. | Alleen bij grote releases waarbij elke tussenstap bewaard moet blijven. |
| **Rebase and Merge** | Plaatst alle commits lineair bovenop `main` zonder merge commit. | Alleen voor ervaren gebruikers; herschrijft commit-hashes. |

---

## 6. Troubleshooting: Merge Conflicten Oplossen

Een merge conflict ontstaat wanneer **exact dezelfde regels in hetzelfde bestand** verschillend zijn aangepast in twee branches.

### In 3 Stappen Oplossen

| Stap | Actie | Commando / Handeling |
| :--- | :--- | :--- |
| **1. Bekijk conflicten** | Lijst bestanden met conflicten op | `git diff --name-only --diff-filter=U` *(en `git diff <bestand>`)* |
| **2. Open & Bewerk** | Kies de juiste code en verwijder markers | Verwijder `<<<<<<<`, `=======` en `>>>>>>>` in je editor *(VS Code)* |
| **3. Stage & Commit** | Rond de merge af | `git add <bestand>` → `git commit -m "Merge branch 'feature/new-design'"` |

```javascript
// Voorbeeld van conflict-markers in src/components/Button.js:
<<<<<<< HEAD                  // Jouw huidige wijzigingen (Current changes)
const buttonColor = 'blue';
=======                       // Scheidingslijn (Divider)
const buttonColor = 'red';
>>>>>>> feature/new-design    // Binnenkomende wijzigingen (Incoming changes)
```

**Aanbevolen:** Voer regelmatig `git pull origin main` uit binnen je feature-branch om conflicten vroeg op te sporen en klein te houden.

---

## 7. Geavanceerde Git: Cherry-picking, Tags & `.gitignore`

### Cherry-picking (Specifieke Commit Overzetten)

Met `cherry-pick` kopieer je **één enkele commit** van een andere branch naar je huidige branch zonder de volledige branch te mergen:

```bash
git log --oneline               # 1. Zoek de commit hash (bv. a1b2c3d)
git cherry-pick a1b2c3d         # 2. Pas de commit toe op je huidige branch

# Bij een conflict tijdens cherry-pick:
git add .
git cherry-pick --continue      # Of breek af met: git cherry-pick --abort
```

### Git Tags (Releases & Versioning)

```bash
git tag -a v1.2.0 -m "Release 1.2.0"    # Geannoteerde release-tag aanmaken
git push origin v1.2.0                  # Een specifieke tag pushen
git push origin --tags                  # Alle lokale tags pushen
```

### `.gitignore` & Zero Secrets

Plaats `.gitignore` altijd in de **root** van je repository:

```text
# Dependencies & build output
node_modules/
dist/
bin/
obj/

# Secrets & lokale omgevingsvariabelen (nooit committen)
.env
appsettings.Development.json
```

**Bestand dat al tracked is alsnog uit Git verwijderen (maar lokaal behouden):**

```bash
git rm --cached .env
```

**Opgelet (Security):** Commit **nooit** wachtwoorden, API-sleutels of tokens naar Git. Gebruik **GitHub Actions Secrets** voor CI/CD en een genegeerd `.env`-bestand of `dotnet user-secrets` lokaal.
