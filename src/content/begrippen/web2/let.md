---
type: begrip
slug: "let"
titel: "let"
beginletter: "L"
vak: "WEB2"
semester: "SEM2"
gerelateerde_vakken: ["C# Programmeren", "Web 3", "Java"]
tags: ["keywords", "variabelen", "scope"]
---

# let

*Het moderne JavaScript-keyword om variabelen met block-scope te declareren. Binnen de cursus Web 2 vervangt `let` het oudere `var` om ongewenste scope-fouten te voorkomen en aan te sluiten bij talen zoals C#.*

### Over de vakken heen
In C# en Java hebben variabelen altijd block-scope (binnen de accolades `{ }`). Het klassieke JavaScript `var` had functie-scope en werd "gehoist", wat tot verwarring leidde. `let` brengt de variabeledeclaratie in JavaScript op één lijn met de strenge scoperegels van backendtalen.

### Codevoorbeeld
```javascript
let teller = 0;
for (let i = 0; i < 5; i++) {
    teller += i;
}
// 'i' is hierbuiten niet toegankelijk (block-scope)
```
