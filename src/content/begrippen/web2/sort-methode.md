---
type: begrip
slug: "sort-methode"
titel: "sort"
beginletter: "S"
vak: "WEB2"
semester: "SEM2"
gerelateerde_vakken: ["C# Programmeren", "Algoritmen", "Web 3"]
tags: ["arrays", "sorteren", "methods"]
---

# sort

*Een array-methode die de elementen van een array op hun plaats (in-place) sorteert. Omdat het standaardgedrag elementen converteert naar strings, moet je in de praktijk bijna altijd een vergelijkingsfunctie (comparator) meegeven om correct numeriek of alfabetisch te sorteren.*

### Over de vakken heen
In C# komt dit overeen met `` `List<T>.Sort()` `` en de `` `IComparer<T>` ``-interface, of LINQ `OrderBy()`. De comparator retourneert een negatief getal indien \(a < b\), 0 indien gelijk, en een positief getal indien \(a > b\).

### Codevoorbeeld
```javascript
let getallen = [100, 25, 5, 40];
// Numeriek sorteren van klein naar groot:
getallen.sort((a, b) => {
    return a - b;
});
console.log(getallen); // [5, 25, 40, 100]
```
