---
type: begrip
slug: "getattribute-setattribute"
titel: "getAttribute en setAttribute"
beginletter: "G"
vak: "WEB2"
semester: "SEM2"
gerelateerde_vakken: ["Web 1", "Web 3"]
tags: ["dom", "attributen", "methods"]
---

# getAttribute en setAttribute

*DOM-methoden waarmee je respectievelijk de actuele stringwaarde van een HTML-attribuut opvraagt of een nieuwe waarde aan dat attribuut toekent. Ze werken op zowel standaardattributen (zoals `src` of `href`) als op custom data-attributen.*

### Over de vakken heen
In Web 1 schrijf je attributen statisch in markup (`<img src="...">`). In Web 2 pas je met deze methoden eigenschappen runtime aan. In XML- en dataconverters (C# `XElement`) werken attributen via gelijkaardige `GetAttribute` en `SetAttribute` methoden.

### Codevoorbeeld
```javascript
const afbeelding = document.querySelector("img");
let oudeBron = afbeelding.getAttribute("src");
afbeelding.setAttribute("src", "images/homer.png");
```
