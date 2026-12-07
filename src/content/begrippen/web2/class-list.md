---
type: begrip
slug: "class-list"
titel: "classList"
beginletter: "C"
vak: "WEB2"
semester: "SEM2"
gerelateerde_vakken: ["Web 1", "Web 3"]
tags: ["dom", "css", "styling", "properties"]
---

# classList

*Een property van een DOM-element die toegang geeft tot een lijst van zijn CSS-classes via handige methoden zoals `add`, `remove` en `contains`. Het voorkomt foutgevoelig knip- en plakwerk in klassieke strings met spaties.*

### Over de vakken heen
In Web 1 werd styling puur statisch gedefinieerd via het HTML `class`-attribuut en CSS-bestanden. In Web 2 vormt `classList` de standaardbrug om dynamische statuswijzigingen (zoals `.is-active`, `.hidden`, `.error`) toe te passen zonder presentatiedetails hard in JavaScript te coderen.

### Codevoorbeeld
```javascript
const melding = document.querySelector("#status");
melding.classList.add("opvallend");
if (melding.classList.contains("fout")) {
    melding.classList.remove("fout");
}
```
