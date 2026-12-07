---
type: begrip
slug: "node-vs-element"
titel: "Node vs. Element"
beginletter: "N"
vak: "WEB2"
semester: "SEM2"
gerelateerde_vakken: ["Web 1", "Data Structures", "Web 3"]
tags: ["dom", "architectuur", "nodes"]
---

# Node vs. Element

*In de DOM-tree is elke bouwsteen een node (waaronder element nodes, text nodes en comment nodes), terwijl een element specifiek slaat op een HTML-tag (zoals `<div>` of `<p>`). Eigenschappen zoals `.children` en `.firstElementChild` filteren automatisch op HTML-elementen en negeren pure tekstnodes.*

### Over de vakken heen
In XML-verwerking (zoals `XmlNode` vs. `XmlElement` in .NET) geldt exact dezelfde overervingsrelatie: een element is een gespecialiseerd type van een generieke boomnode.

### Codevoorbeeld
```javascript
const lijst = document.querySelector("ul");
console.log(lijst.childNodes.length); // Telt ook witruimte en tekstnodes mee
console.log(lijst.children.length);   // Telt enkel de <li> HTML-elementen
```
