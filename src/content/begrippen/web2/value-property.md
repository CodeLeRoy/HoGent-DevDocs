---
type: begrip
slug: "value-property"
titel: "value"
beginletter: "V"
vak: "WEB2"
semester: "SEM2"
gerelateerde_vakken: ["Web 1", "Web 3"]
tags: ["formulieren", "dom", "invoer", "properties"]
---

# value

*Een specifieke property die hoort bij invoerelementen (zoals `<input>`, `<textarea>` en `<select>`) om de actuele ingevoerde waarde uit te lezen of in te stellen. De uitgelezen waarde is in JavaScript altijd van het type string, zelfs bij numerieke velden.*

### Over de vakken heen
In Web 1 gebruik je het `value`-attribuut voor de initiële HTML-waarde. In Web 2 haalt `.value` de dynamisch getypte gebruikersinvoer op. In C# desktoptoepassingen komt dit overeen met `textBox.Text`.

### Codevoorbeeld
```javascript
const invoer = document.querySelector("#txtAantal");
let aantalAlsTekst = invoer.value; // "5"
let aantal = Number.parseInt(aantalAlsTekst, 10); // 5 (number)
```
