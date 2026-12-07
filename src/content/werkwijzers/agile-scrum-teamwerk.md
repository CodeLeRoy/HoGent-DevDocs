---
type: werkwijzer
slug: "agile-scrum-teamwerk"
titel: "Werkwijzer: Agile & Scrum Teamwerk"
vak: "PROJECT"
semester: "SEM2"
gerelateerde_vakken: ["PRG1", "PRG2", "WEB2", "WEB3"]
tags: ["agile", "scrum", "invest", "gherkin", "definition-of-done", "github-projects"]
---

# Werkwijzer: Agile & Scrum Teamwerk

Teamafspraken, rolverdeling, kwaliteitsstandaarden (`INVEST` & `Definition of Done`), sprint-ceremonies en werken met **GitHub Projects** binnen projectvakken aan HoGent. Kerndoel: **iedereen programmeert én draagt bij aan kwaliteit**.

---

## 1. Teamstructuur & Rolverdeling

Binnen een klein studententeam ontwikkelt elk teamlid actief mee aan de codebase. Daarnaast neemt elk lid een duidelijke **eindverantwoordelijkheid (Accountability)** op zodat niets tussen de mazen van het net valt.

| Rol | Focus & Eindverantwoordelijkheid | Kernverantwoordelijkheden |
| :--- | :--- | :--- |
| **Product Owner (PO)** | `ACCOUNTABLE: VALUE` | Beheert en prioriteert de Product Backlog, verduidelijkt functionele eisen, bewaakt de scope per sprint en valideert opgeleverde features tijdens de Sprint Review. |
| **Scrum Master (SM)** | `ACCOUNTABLE: PROCESS` | Faciliteert de sprint-ceremonies, bewaakt WIP-limieten op het bord, ruimt blokkades (impediments) op en ziet toe op de teamafspraken. |
| **QA Engineer (QA)** | `ACCOUNTABLE: QUALITY` | Stimuleert *shift-left testing*, controleert of elke User Story duidelijke Gherkin-acceptatiecriteria heeft en bewaakt de Definition of Done en testdekking. |
| **DevOps Engineer (Ops)** | `ACCOUNTABLE: PIPELINE` | Onderhoudt GitHub Actions CI/CD-pipelines, branching-beveiliging, Docker-configuratie en reproduceerbare ontwikkelomgevingen. |

**Aanbevolen:** Roteer deze rollen per sprint of per projectfase zodat elke student ervaring opdoet met zowel productbeheer, procesbewaking, testen als CI/CD.

---

## 2. Sprint-Ceremonies

Een sprint duurt doorgaans **1 tot 2 weken** en levert aan het einde een werkend, testbaar increment op (gebouwd in **Vertical Slices**: van database en domein tot API, UI en tests).

| Ceremonie | Moment & Richtduur | Doel & Concrete Output |
| :--- | :--- | :--- |
| **Sprint Planning** | Start van de sprint (30–60 min) | Kies haalbare User Stories uit de geprioriteerde backlog, splits ze op in concrete subtaken (Issues) en leg het **Sprint Goal** vast. |
| **Daily Standup** | Elke werkdag / lesdag (max. 10 min) | Kort afstemmen: (1) Wat heb ik sinds gisteren afgerond? (2) Waar werk ik vandaag aan? (3) Welke blokkades zijn er? Technische discussies volgen *na* de standup. |
| **Sprint Review** | Einde van de sprint (30 min) | Live demonstratie van uitsluitend **Done** functionaliteit op de gedeployde of `main`-versie (geen halve features op lokale branches). Verzamel feedback voor de volgende backlog. |
| **Sprint Retrospective** | Na de Sprint Review (20–30 min) | Evalueer de samenwerking: wat liep goed, wat kan beter en welke **1 à 2 concrete verbeteracties** nemen we mee naar de volgende sprint? |

---

## 3. Kwaliteitsstandaarden: `INVEST`, Gherkin & `Definition of Done`

### 3.1 `INVEST`-criteria voor User Stories

Elke User Story op de backlog wordt getoetst aan de zes **INVEST**-criteria voordat de sprint start:

| Letter | Criterium | Controlepunten |
| :---: | :--- | :--- |
| **I** | **Independent** | De story kan zelfstandig gebouwd en getest worden zonder strikte blokkade op andere stories. |
| **N** | **Negotiable** | Beschrijft *wat* de gebruiker wil en *waarom*, zonder alle technische details op voorhand dicht te timmeren. |
| **V** | **Valuable** | Levert zichtbare waarde op voor een echte eindgebruiker (geen puur technische taak vermomd als story). |
| **E** | **Estimable** | Het team begrijpt de scope voldoende om de omvang realistisch in te schatten. |
| **S** | **Small** | Past ruim binnen één sprint (ideaal: 1 tot 3 dagen ontwikkeltijd per story). |
| **T** | **Testable** | Bevat objectieve, verifieerbare acceptatiecriteria waarmee **Goed** of **Fout** eenduidig vast te stellen is. |

### 3.2 Acceptatiecriteria in Gherkin (`Given / When / Then`)

Schrijf bij elke User Story minstens één *happy path* én één *foutpad*:

```gherkin
Scenario: Succesvol inschrijven voor een opleidingsonderdeel (Happy Path)
  Given een ingelogde student op het inschrijvingsscherm
  And het opleidingsonderdeel "PRG2" heeft nog beschikbare plaatsen
  When de student klikt op "Inschrijven"
  Then slaat de API de inschrijving op met statuscode 201 Created
  And verschijnt "PRG2" direct in het overzicht van de student

Scenario: Dubbele inschrijving wordt geweigerd (Foutpad)
  Given de student is al ingeschreven voor "PRG2" in het huidige academiejaar
  When de student opnieuw probeert in te schrijven voor "PRG2"
  Then weigert de domeinlaag de inschrijving met een duidelijke foutmelding
  And toont de UI een gebruiksvriendelijke melding zonder te crashen
```

### 3.3 Definition of Done (`DoD`)

Een taak of User Story mag pas naar de kolom **Done** verplaatst worden wanneer aan **alle** voorwaarden voldaan is:

- [ ] **Vertical Slice compleet:** Alle betrokken lagen (database, domein, API, frontend en documentatie) werken samen.
- [ ] **Codekwaliteit:** Code compileert zonder warnings, volgt de teamconventies en bevat geen debug-logs of uitcommentarieerde restcode.
- [ ] **Tests groen:** Relevante unit- en integratietesten zijn geschreven en alle geautomatiseerde testen slagen in CI.
- [ ] **Acceptatiecriteria geverifieerd:** Zowel het happy path als de foutpaden uit de Gherkin-scenario's zijn manueel getest.
- [ ] **Code Review afgerond:** Pull Request is gereviewed en goedgekeurd door minstens één teamgenoot (zie [Werkwijzer: Git & GitHub Team Workflow](/content/werkwijzers/git-github-workflow)).
- [ ] **Documentatie synchroon:** Architectuur- en datamodeldiagrammen in `/docs` komen overeen met de gebouwde code.
- [ ] **Gemerged op `main`:** Feature-branch is via *Squash and Merge* samengevoegd en opgeruimd.

---

## 4. Samenwerking op GitHub Projects

Gebruik één centraal **GitHub Projects**-bord gekoppeld aan de repository zodat taken, branches en Pull Requests automatisch gesynchroniseerd blijven.

### Aanbevolen kolommen & WIP-limieten

| Kolom | Betekenis | Aanbevolen WIP-limiet |
| :--- | :--- | :--- |
| **Backlog** | Geprioriteerde User Stories voor toekomstige sprints | Geen limiet |
| **Sprint Ready** | Uitgewerkte en ingeschatte taken voor de lopende sprint (voldoen aan INVEST) | Sprint-capaciteit |
| **In Progress** | Actief in ontwikkeling op een eigen feature-branch | Max. **1 item per teamlid** |
| **In Review** | Pull Request staat open, CI is groen, wacht op peer review | Max. **2 à 3 items** |
| **Done** | Gemerged in `main` en voldoet volledig aan de Definition of Done | Geen limiet |

**Opgelet (WIP-limieten):** Start geen nieuwe taak zolang er nog open Pull Requests van teamgenoten op review wachten. Eerst reviewen en afronden (*Stop starting, start finishing*) voorkomt opstapeling en merge-conflicten aan het einde van de sprint.

### Volledige traceerbaarheid op GitHub

1. **Elk stuk werk start met een Issue:** Gebruik duidelijke labels (`feat`, `bug`, `docs`, `chore`) en wijs altijd een *Assignee* en *Milestone* (Sprint) toe.
2. **Koppel branch en PR aan het Issue:** Gebruik het issuenummer in de branch-naam (bv. `feat/14-student-inschrijving`) en zet `Closes #14` in de PR-beschrijving.
3. **Automatische statusupdates:** Zodra een PR met `Closes #14` wordt gemerged naar `main`, sluit GitHub het Issue automatisch en verplaatst de kaart op het bord naar **Done**.
