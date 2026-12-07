---
type: werkwijzer
slug: "naamgevingsconventies-traceerbaarheid"
titel: "Werkwijzer: Git & GitHub Naamgeving en Traceerbaarheid"
vak: "PROJECT"
semester: "SEM2"
gerelateerde_vakken: ["PRG1", "PRG2", "WEB2", "WEB3"]
tags: ["git", "github", "naamgeving", "traceerbaarheid", "conventional-commits", "pull-requests"]
---

# Werkwijzer: Git & GitHub Naamgeving en Traceerbaarheid

Standaarden voor uniforme benamingen van Issues, Branches, Commits en Pull Requests binnen projectteams. Kerndoel: **100% traceerbaarheid in GitHub** waarbij het issuenummer altijd vooraan zichtbaar blijft. Zie ook de [Werkwijzer: Git & GitHub Team Workflow](/content/werkwijzers/git-github-workflow) en de [Werkwijzer: Agile & Scrum Teamwerk](/content/werkwijzers/agile-scrum-teamwerk).

---

## 1. Uniforme Naamgevingsconventie (End-to-End Mapping)

Gebruik voor elk type werk één vaste code die doorloopt in alle stappen van jullie workflow *(van GitHub Issue tot Pull Request)*. Door het **issuenummer (`<nr>`) altijd vooraan** te plaatsen, blijft de koppeling direct leesbaar in compacte GitHub-overzichten, commit-lijsten en PR-tabbladen zonder dat het nummer wordt afgekapt.

| Type werk | Issue Titel | GitHub Label | Branch Naam | Commit Message | PR Titel |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **User Story / Feature** | `[US] Korte omschrijving` | `user-story` | `feat/<nr>-korte-slug` | `feat(#<nr>): ...` | `[FEAT] #<nr> - Korte omschrijving` |
| **Bugfix** | `[BUG] Korte omschrijving` | `bug` | `fix/<nr>-korte-slug` | `fix(#<nr>): ...` | `[FIX] #<nr> - Korte omschrijving` |
| **Documentatie** | `[DOC] Korte omschrijving` | `documentation` | `docs/<nr>-korte-slug` | `docs(#<nr>): ...` | `[DOC] #<nr> - Korte omschrijving` |
| **Refactoring / Tech Debt** | `[REF] Korte omschrijving` | `refactor` | `refactor/<nr>-korte-slug` | `refactor(#<nr>): ...` | `[REF] #<nr> - Korte omschrijving` |
| **CI/CD, Config & Setup** | `[CHORE] Korte omschrijving` | `chore` | `chore/<nr>-korte-slug` | `chore(#<nr>): ...` | `[CHORE] #<nr> - Korte omschrijving` |

**Gouden regel:** Plaats het **issuenummer (`<nr>`)** consequent vooraan in de branchnaam (`<type>/<nr>-...`), de commit-scope (`<type>(#<nr>): ...`) en de PR-titel (`[TYPE] #<nr> - ...`).

### Concreet Voorbeeld (Van Begin tot Eind)

| Stap | Onderdeel | Concreet Voorbeeld | Toelichting |
| :--- | :--- | :--- | :--- |
| **1** | **GitHub Issue (`#14`)** | `[US] Gebruiker kan inloggen met e-mailadres` | Aangemaakt via het User Story-template met label `user-story`. |
| **2** | **Branch** | `feat/14-user-login` | Issuenummer vooraan zonder `#` zorgt voor automatische koppeling in GitHub. |
| **3** | **Commit(s)** | `feat(#14): add login endpoint and validation` | Atomaire Conventional Commit met issuenummer als scope en Engelse gebiedende wijs. |
| **4** | **Pull Request** | `[FEAT] #14 - Gebruiker kan inloggen met e-mailadres` | Bevat `Closes #14` in de PR-beschrijving zodat het issue automatisch sluit bij merge. |

---

## 2. Regels per Onderdeel

### Issue Titels & Labels

- **Vaste prefix:** Begin elke titel met `[US]`, `[BUG]`, `[DOC]`, `[REF]` of `[CHORE]`, gevolgd door een spatie en een hoofdletter.
- **Kort en concreet:** Beschrijf het gewenste resultaat of probleem in maximaal 6 tot 8 woorden.
- **Bijpassend label:** Koppel elk issue aan een van de vijf kernlabels (`user-story`, `bug`, `documentation`, `refactor`, `chore`).

### Branch Namen

- **Formaat:** `<type>/<nr>-<korte-slug>`
- **Kebab-case:** Gebruik uitsluitend kleine letters, cijfers en koppeltekens (`-`). Geen hoofdletters, spaties of underscores (`_`).
- **Opgelet (geen `#` in branchnamen):** Zet bewust **geen `#`** in een branchnaam — gebruik altijd `feat/14-user-login` en nooit `feat/#14-user-login`. In Bash/Zsh en veel terminalcommando's wordt `#` geïnterpreteerd als het begin van een commentaarregel, waardoor Git-commando's zonder extra escaping breken. GitHub koppelt het issue automatisch op basis van het getal direct na de `/`.
- **Voorbeelden:**
  - `feat/14-user-login`
  - `fix/23-null-pointer-checkout`
  - `docs/8-update-readme-setup`
  - `refactor/31-extract-auth-service`
  - `chore/5-configure-ci-pipeline`

### Commit Messages & Pull Requests

- **Commit message:** Gebruik het formaat `<type>(#<nr>): <Engelse omschrijving in gebiedende wijs>`, bijvoorbeeld:
  - `feat(#14): add login endpoint and validation`
  - `fix(#23): handle null customer during checkout`
  - `docs(#8): document local docker setup steps`
- **Pull Request titel:** Gebruik `[TYPE] #<nr> - Korte omschrijving`, bijvoorbeeld `[FEAT] #14 - Gebruiker kan inloggen met e-mailadres`.
- **Automatisch sluiten:** Zet in de PR-beschrijving altijd `Closes #<nr>` of `Fixes #<nr>` zodat het ticket bij de merge automatisch sluit en naar **Done** verhuist op het GitHub Projects-bord.

---

## 3. Frictieloos & Automatisch Afdwingen in de Repository

Afspraken in een document werken het best wanneer templates en CI het team automatisch helpen ze foutloos na te leven.

### 1. Issue Templates in `.github/ISSUE_TEMPLATE/`

Zorg dat voor de verschillende werktypes gestructureerde templates klaarstaan, zodat niemand een leeg issue hoeft in te vullen:

| Type | Prefix | Label | Doel |
| :--- | :--- | :--- | :--- |
| User Story | `[US] ` | `user-story` | Nieuwe functionaliteit met `INVEST`- en Gherkin-acceptatiecriteria |
| Bug Report | `[BUG] ` | `bug` | Fouten reproduceren en verwacht vs. werkelijk gedrag vastleggen |
| Documentatie | `[DOC] ` | `documentation` | Handleidingen, architectuurdiagrammen en kennisbankartikelen |
| Refactoring | `[REF] ` | `refactor` | Codeverbeteringen en technische schuld wegwerken |
| Chore | `[CHORE] ` | `chore` | CI/CD-pipelines, dependencies en repository-configuratie |

### 2. Branches Aanmaken vanuit het GitHub Issue

1. Open het toegewezen issue op GitHub *(bv. `#14`)*.
2. Klik in de rechterzijbalk onder **Development** op **Create a branch**.
3. GitHub genereert automatisch `<nr>-titel-slug` *(bv. `14-us-gebruiker-kan-inloggen`)*.
4. Pas de prefix aan naar het juiste type *(bv. `feat/14-user-login`)* en voer de getoonde `git fetch` / `git checkout` commando's lokaal uit.

### 3. PR Template Standaardiseren (`.github/PULL_REQUEST_TEMPLATE.md`)

Neem bovenaan de checklist in `.github/PULL_REQUEST_TEMPLATE.md` een vaste naamgevingscontrole op vóór de review start:

```markdown
- [ ] **Naamgeving:** PR-titel volgt `[FEAT|FIX|DOC|REF|CHORE] #<nr> - Korte omschrijving`
- [ ] **Branch:** Volgt `<type>/<nr>-korte-slug` zonder `#` (bv. `feat/14-user-login`)
- [ ] **Koppeling:** PR-beschrijving bevat `Closes #<nr>` of `Fixes #<nr>`
```

### 4. Automatische Validatie via GitHub Actions (Actief in CI: `.github/workflows/naming-check.yml`)

In **HoGent-DevDocs** draait `.github/workflows/naming-check.yml` als actief onderdeel van de CI-controles bij elke Pull Request op `main`. De workflow controleert automatisch de **PR-titel**, de **branchnaam** en de aanwezigheid van een **issue-koppeling** (`Closes #<nr>` / `Fixes #<nr>`) in de PR-beschrijving:

```yaml
name: Naming Convention Check

on:
  pull_request:
    branches: [ main ]
    types: [ opened, edited, synchronize, reopened ]

permissions:
  contents: read

jobs:
  validate-naming:
    runs-on: ubuntu-latest
    steps:
      - name: Check PR Title Format
        shell: bash
        env:
          PR_TITLE: ${{ github.event.pull_request.title }}
        run: |
          if [[ ! "$PR_TITLE" =~ ^\[(FEAT|FIX|DOC|REF|CHORE)\]\ #[0-9]+\ -\ .+$ ]]; then
            echo "[FOUT] Ongeldige PR-titel: '$PR_TITLE'"
            echo "[OK] Verwacht formaat: [FEAT|FIX|DOC|REF|CHORE] #<nr> - Korte omschrijving"
            exit 1
          fi
          echo "[OK] PR-titel is geldig: '$PR_TITLE'"

      - name: Check Branch Name Format
        shell: bash
        env:
          BRANCH_NAME: ${{ github.head_ref }}
        run: |
          if [[ ! "$BRANCH_NAME" =~ ^(feat|fix|docs|refactor|chore)/[0-9]+-[a-z0-9-]+$ ]]; then
            echo "[FOUT] Ongeldige branchnaam: '$BRANCH_NAME'"
            echo "[OK] Verwacht formaat: feat|fix|docs|refactor|chore/<nr>-korte-slug"
            exit 1
          fi
          echo "[OK] Branchnaam is geldig: '$BRANCH_NAME'"

      - name: Check Issue Reference in PR Description
        shell: bash
        env:
          PR_BODY: ${{ github.event.pull_request.body }}
        run: |
          shopt -s nocasematch
          if [[ ! "$PR_BODY" =~ (close|closes|closed|fix|fixes|fixed|resolve|resolves|resolved)[[:space:]]+#[0-9]+ ]]; then
            echo "[FOUT] Geen issue-koppeling gevonden in PR-beschrijving."
            echo "[OK] Voeg 'Closes #<nr>' of 'Fixes #<nr>' toe."
            exit 1
          fi
          echo "[OK] Issue-koppeling gevonden in PR-beschrijving."
```

---

## 4. Korte Checklist voor het Team

- [ ] **Issue:** Begint met `[US]`, `[BUG]`, `[DOC]`, `[REF]` of `[CHORE]` en draagt het juiste kernlabel.
- [ ] **Branch:** Volgt `feat/`, `fix/`, `docs/`, `refactor/` of `chore/` gevolgd door `<nr>-korte-slug` in `kebab-case` (zonder `#`).
- [ ] **Commits:** Volgen `<type>(#<nr>): Engelse omschrijving in gebiedende wijs` (bv. `feat(#14): add login endpoint and validation`).
- [ ] **Pull Request:** Volgt `[FEAT|FIX|DOC|REF|CHORE] #<nr> - Korte omschrijving` en bevat `Closes #<nr>` in de beschrijving.
