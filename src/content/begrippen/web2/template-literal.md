---
type: begrip
slug: "template-literal"
titel: "Template Literal"
beginletter: "T"
vak: "WEB2"
semester: "SEM2"
gerelateerde_vakken: ["C# Programmeren", "Web 3"]
tags: ["strings", "es6", "syntaxis"]
---

# Template Literal

*Een string-notatie afgebakend door backticks (`` ` ``) waarmee je expressies en variabelen rechtstreeks in een string kunt injecteren via `${variabele}`. Ze kunnen bovendien vlot over meerdere regels heen lopen.*

### Over de vakken heen
In C# staat dit bekend als string interpolatie (`$"De score is {score}"`). Het vervangt omslachtig aaneenplakken met de `+`-operator en maakt het dynamisch samenstellen van HTML-strings aanzienlijk leesbaarder.

### Codevoorbeeld
```javascript
let naam = "Mieke";
let score = 95;
let bericht = `Proficiat ${naam}, jouw score bedraagt ${score}%!`;
```
