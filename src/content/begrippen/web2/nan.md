---
type: begrip
slug: "nan"
titel: "NaN (Not a Number)"
beginletter: "N"
vak: "WEB2"
semester: "SEM2"
gerelateerde_vakken: ["C# Programmeren", "Databases"]
tags: ["numbers", "foutafhandeling", "types"]
---

# NaN (Not a Number)

*Een speciale numerieke waarde die aangeeft dat een bewerking die een geldig getal had moeten opleveren, mislukt is. Je controleert of een waarde ongeldig is via `Number.isNaN()`.*

### Over de vakken heen
In C# en Java gooit een mislukte parsing-operatie (zoals `int.Parse("abc")`) een `FormatException`, tenzij je `int.TryParse` gebruikt. In JavaScript gooit `Number.parseInt("abc")` geen exception maar retourneert het stil de waarde `NaN`.

### Codevoorbeeld
```javascript
let input = "geenGetal";
let parsed = Number.parseInt(input, 10);

if (Number.isNaN(parsed)) {
    console.log("Dit is geen geldig getal!");
}
```
