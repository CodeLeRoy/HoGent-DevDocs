---
type: begrip
slug: "nodelist"
titel: "NodeList"
beginletter: "N"
vak: "WEB2"
semester: "SEM2"
gerelateerde_vakken: ["C# Programmeren", "Web 3"]
tags: ["dom", "collecties", "selectie"]
---

# NodeList

*Een collectie-object dat een geordende verzameling van DOM-nodes bevat, zoals geretourneerd door methoden als `querySelectorAll` of `getElementsByClassName`. Hoewel je er net als bij een array met indices en `.length` doorheen kunt lopen, is het technisch gezien geen volwaardige array.*

### Over de vakken heen
In C# komt dit overeen met een `IEnumerable<T>` of `IReadOnlyList<T>`: een verzameling waar je doorheen kunt loopen met een index of `foreach`, maar die niet over alle mutatiemethoden van een echte `List` beschikt.

### Codevoorbeeld
```javascript
const paragrafen = document.querySelectorAll("p");
for (let i = 0; i < paragrafen.length; i++) {
    paragrafen[i].textContent = `Paragraaf ${i + 1}`;
}
```
