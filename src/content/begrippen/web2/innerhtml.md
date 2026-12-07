---
type: begrip
slug: "innerhtml"
titel: "innerHTML"
beginletter: "I"
vak: "WEB2"
semester: "SEM2"
gerelateerde_vakken: ["Web 1", "Web 3", "Security"]
tags: ["dom", "tekst", "html", "manipulatie"]
---

# innerHTML

*Een property van een DOM-element die alle HTML-opmaak en tekst tussen de openings- en sluitingstag als één string representeert. Het instellen van `.innerHTML` verwijdert en herbouwt alle onderliggende kind-elementen, waardoor bestaande event listeners op die kinderen verloren gaan.*

### Over de vakken heen
In Web 1 schrijf je de HTML-structuur handmatig. In Web 2 kan `.innerHTML` snel content injecteren, maar vormt het een potentieel beveiligingsrisico voor XSS (Cross-Site Scripting) als ongefilterde gebruikersinvoer wordt geplakt. Moderne frameworks (zoals React of Angular) vermijden directe innerHTML-toekenning en gebruiken veilige templates.

### Codevoorbeeld
```javascript
const container = document.querySelector("#resultaat");
// Overschrijft alle bestaande kinderen met nieuwe HTML
container.innerHTML = "<p>Nieuwe <strong>boodschap</strong></p>";
```
