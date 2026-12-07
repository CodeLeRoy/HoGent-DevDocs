---
type: begrip
slug: "textcontent"
titel: "textContent"
beginletter: "T"
vak: "WEB2"
semester: "SEM2"
gerelateerde_vakken: ["Web 1", "Web 3"]
tags: ["dom", "tekst", "properties"]
---

# textContent

*Een property van een DOM-element waarmee je de zuivere tekstuele inhoud (inclusief die van alle afstammelingen) opvraagt of overschrijft. Eventuele HTML-tags die je aan `textContent` toekent, worden letterlijk als platte tekst weergegeven en niet als nieuwe DOM-nodes geïnterpreteerd.*

### Over de vakken heen
In tegenstelling tot `innerHTML` is `textContent` volledig immuun voor script-injecties (XSS) en veel sneller voor het bijwerken van tekstvelden zoals labels, titels of paragrafen.

### Codevoorbeeld
```javascript
const paragraaf = document.querySelector("#status");
paragraaf.textContent = "Gegevens succesvol bewaard!";
```
