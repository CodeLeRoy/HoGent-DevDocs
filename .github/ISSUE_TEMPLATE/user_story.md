---
name: User Story
about: Maak een nieuwe User Story aan voor de backlog volgens de INVEST- en Gherkin-standaarden.
title: "[US] "
labels: ["user-story"]
assignees: ''
---

### User Story Beschrijving
**Als** [Rol / Persona, bijv. Student AJ1 / Student AJ2 / Lector],
**wil ik** [Functionaliteit / Actie],
**zodat** [Concrete waarde of voordeel voor de gebruiker].

---

### Acceptance Criteria (Gherkin)
*Definieer zowel het Happy Path als het belangrijkste Foutpad (Edge Case) in Given/When/Then-formaat.*

#### Scenario 1: Happy Path
```gherkin
Given [Initiële context of voorwaarde]
When [De actie die de gebruiker uitvoert]
Then [Het verwachte resultaat in het systeem]
```

#### Scenario 2: Foutafhandeling / Edge Case
```gherkin
Given [Initiële context met ongeldige of ontbrekende invoer]
When [De actie die de gebruiker probeert uit te voeren]
Then [Het verwachte veilige resultaat zonder crash]
```

---

### Vertical Slice Takenlijst
- [ ] **Content & Data:** Markdown-bestanden, frontmatter of data loaders bijwerken.
- [ ] **UI & Theme:** VitePress-configuratie, Vue-componenten en HOGENT-huisstijl aanpassen (enkel maintainers).
- [ ] **Documentatie:** Architectuur- en projectdocumentatie in `/docs` synchroon houden.
- [ ] **Validatie:** `npm test` en `npm run docs:build` slagen zonder fouten.

---

### INVEST & Schatting Checklist
- [ ] **Independent:** Kan dit ticket onafhankelijk van andere stories worden opgepakt?
- [ ] **Negotiable:** Is de technische invulling bespreekbaar?
- [ ] **Valuable:** Levert dit direct aantoonbare waarde op voor de eindgebruiker?
- [ ] **Estimable:** Is de omvang duidelijk genoeg om te schatten?
- [ ] **Small:** Past deze vertical slice ruim binnen één sprint?
- [ ] **Testable:** Zijn de Gherkin Acceptance Criteria eenduidig testbaar?

**Geschatte Story Points (Fibonacci: 1, 2, 3, 5, 8):** [Vul in]
**Prioriteit:** [Must Have / Should Have / Could Have]
