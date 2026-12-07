---
type: begrip
slug: "queryselector-queryselectorall"
titel: "querySelector en querySelectorAll"
beginletter: "Q"
vak: "WEB2"
semester: "SEM2"
gerelateerde_vakken: ["Web 1", "Web 3"]
tags: ["dom", "selectoren", "css", "methods"]
---

# querySelector en querySelectorAll

*Moderne methoden van `document` (of een element) om elementen in de DOM-tree op te sporen met behulp van willekeurige CSS-selectoren. `querySelector` geeft het eerste overeenkomstige element terug, terwijl `querySelectorAll` een `NodeList` met alle treffers retourneert.*

### Over de vakken heen
In Web 1 heb je CSS-selectoren grondig geoefend (classes, id's, attributen, combinators en pseudo-classes). `querySelector` hergebruikt die volledige CSS-kennis direct in JavaScript, wat compacter en veelzijdiger is dan de oudere methoden zoals `getElementById`.

### Codevoorbeeld
```javascript
// Zoek het eerste element met class 'belangrijk' binnen de container
const eerste = document.querySelector("#container .belangrijk");

// Zoek alle aangevinkte opties in een meervoudige keuzelijst
const gekozenOpties = document.querySelectorAll("#selFruit option:checked");
```
