---
type: begrip
slug: "localecompare"
titel: "localeCompare"
beginletter: "L"
vak: "WEB2"
semester: "SEM2"
gerelateerde_vakken: ["C# Programmeren", "Java", "Databases"]
tags: ["strings", "sorteren", "methods"]
---

# localeCompare

*Een string-methode waarmee je twee stukken tekst correct lexicografisch met elkaar vergelijkt op basis van de taalregels van de browser. Het levert een negatief getal, 0 of een positief getal op naargelang de string vóór, gelijk aan of na de andere string hoort.*

### Over de vakken heen
In C# gebruik je `string.Compare(s1, s2, StringComparison.CurrentCulture)`. Gewone operatoren zoals `<` en `>` kijken in JavaScript naar ASCII-/Unicode-waarden in plaats van alfabetische regels, waardoor `localeCompare` essentieel is voor correcte sortering in formulieren en tabellen.

### Codevoorbeeld
```javascript
let woorden = ["peer", "appel", "citroen"];
woorden.sort((a, b) => {
    return a.localeCompare(b);
});
console.log(woorden); // ["appel", "citroen", "peer"]
```
