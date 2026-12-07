---
type: begrip
slug: "style-property"
titel: "style (CSS Manipulatie)"
beginletter: "S"
vak: "WEB2"
semester: "SEM2"
gerelateerde_vakken: ["Web 1", "Web 3"]
tags: ["css", "styling", "dom", "properties"]
---

# style

*Een object-property van een DOM-element waarmee je inline CSS-eigenschappen programmatorisch kunt uitlezen en aanpassen. Samengestelde CSS-namen met koppeltekens worden in JavaScript geschreven in camelCase (bv. `background-color` wordt `backgroundColor`).*

### Over de vakken heen
Directe stijlwijzigingen via `.style` overschrijven de CSS-bestanden uit Web 1 omdat inline styling de hoogste specificiteit heeft. Binnen Clean Code gebruik je bij voorkeur `.classList` voor vaste stijlen, en reserveer je `.style` voor dynamisch berekende waarden (zoals coördinaten of dynamische RGB-waarden).

### Codevoorbeeld
```javascript
const box = document.querySelector("#kleurVak");
let r = 255, g = 100, b = 50;
box.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
```
