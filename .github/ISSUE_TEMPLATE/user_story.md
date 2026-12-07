---
name: User Story
about: Maak een nieuwe User Story aan voor de backlog volgens de INVEST- en Gherkin-standaarden.
title: '[US] '
labels: ['user-story']
assignees: ''
---

### 📝 User Story Beschrijving
**As a** [Rol / Persona, bijv. Klant / Beheerder / Bezoeker],  
**I want** [Functionaliteit / Actie],  
**So that** [Concrete waarde of voordeel voor de gebruiker].  

---

### ✅ Acceptance Criteria (Gherkin)
*Definieer hieronder zowel het Happy Path als de belangrijkste Foutscenario's (Edge Cases) in Given/When/Then formaat.*

#### Scenario 1: Happy Path
```gherkin
Given [Initiële context of voorwaarde]
When [De actie die de gebruiker uitvoert]
Then [Het verwachte resultaat in het systeem]
```

#### Scenario 2: Foutafhandeling / Validatie
```gherkin
Given [Initiële context met ongeldige of ontbrekende invoer]
When [De actie die de gebruiker probeert uit te voeren]
Then [De verwachte foutmelding / HTTP-status zonder dat data corrupt raakt]
```

---

### 🛠️ Vertical Slice Takenlijst
- [ ] **Docs & Data:** ERD / UML in `/docs` en `database/init.sql` bijwerken.
- [ ] **Domain:** Entiteit(en), domeinvalidatie en `DomainException` + Unit Tests schrijven.
- [ ] **Application & Persistence:** Repository, EF Core configuratie, Service en DTO-mapping.
- [ ] **Presentation (API):** Controller endpoint(s) + `api-tests.http` scenario.
- [ ] **Frontend (UI):** Component(en) / Pagina inclusief loading- en error-state.

---

### 📏 INVEST & Schatting Checklist
- [ ] **Independent:** Kan dit ticket onafhankelijk van andere stories worden opgepakt?
- [ ] **Negotiable:** Is de technische invulling bespreekbaar?
- [ ] **Valuable:** Levert dit direct aantoonbare waarde op voor de eindgebruiker?
- [ ] **Estimable:** Is de omvang duidelijk genoeg om te schatten?
- [ ] **Small:** Is deze vertical slice klein genoeg om binnen één iteratie te voltooien?
- [ ] **Testable:** Zijn de Gherkin Acceptance Criteria eenduidig testbaar?

**Geschatte Story Points (Fibonacci: 1, 2, 3, 5, 8):** [Vul in]  
**Prioriteit:** [Must Have / Should Have / Could Have]