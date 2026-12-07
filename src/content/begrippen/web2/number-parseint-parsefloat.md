---
type: begrip
slug: "number-parseint-parsefloat"
titel: "Number.parseInt en parseFloat"
beginletter: "N"
vak: "WEB2"
semester: "SEM2"
gerelateerde_vakken: ["C# Programmeren", "Databases", "Web 1"]
tags: ["datatypes", "conversie", "numbers"]
---

# Number.parseInt en Number.parseFloat

*Functies waarmee je een numerieke waarde extraheert uit een tekststring. `Number.parseInt` leest gehele getallen met een opgegeven talstelsel (radix 10), terwijl `Number.parseFloat` rekening houdt met decimalen via een puntnotatie.*

### Over de vakken heen
Komt overeen met `int.Parse()` en `double.Parse()` in C#. Een handig voordeel in JavaScript is dat `parseInt` en `parseFloat` trailing niet-numerieke tekens negeren: een string zoals `"12.50 Eur"` wordt moeiteloos omgezet naar het getal `12.5`.

### Codevoorbeeld
```javascript
let prijsTekst = "15.99 Eur";
let prijs = Number.parseFloat(prijsTekst); // 15.99
let aantal = Number.parseInt("4 stuks", 10); // 4
let subtotaal = prijs * aantal;
```
