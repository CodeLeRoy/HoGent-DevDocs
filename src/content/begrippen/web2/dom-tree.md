---
type: begrip
slug: "dom-tree"
titel: "DOM-tree (Document Object Model)"
beginletter: "D"
vak: "WEB2"
semester: "SEM2"
gerelateerde_vakken: ["Web 1", "Web 3", "Data Structures"]
tags: ["dom", "architectuur", "browser"]
---

# DOM-tree (Document Object Model)

*De boomstructuur die de browser in het geheugen opbouwt na het parsen van de HTML-broncode. Zodra deze boomstructuur klaar is, gebruikt de browser uitsluitend nog de DOM-tree om pagina's weer te geven, te stylen en met JavaScript aan te passen.*

### Over de vakken heen
De DOM-tree is een concrete implementatie van een n-aire hierarchische boomstructuur (met root-, parent-, child- en sibling-relaties). In Web 1 schrijf je de platte HTML-tekst; in Web 2 manipuleer je de levende objectenrepresentatie in het RAM-geheugen van de browser.

### Codevoorbeeld
```javascript
// Schematisch: html (root) -> body -> h1, p, ul
let hoofding = document.getElementById("titel");
hoofding.textContent = "Nieuwe titel in de DOM";
```
