---
type: begrip
slug: "where-linq"
titel: "Where (LINQ)"
beginletter: "W"
vak: "PRG1"
semester: "SEM2"
gerelateerde_vakken: ["C#", "SQL Server", "LINQ"]
tags: ["linq", "filtering", "csharp"]
---

# Where (LINQ)

*De `Where`-extensiemethode in LINQ filtert een gegevensverzameling op basis van een predicaat en retourneert uitsluitend die elementen die aan de voorwaarde voldoen. Het filtercriterium wordt meestal meegegeven als een beknopte lambda-expressie (`Func<T, bool>`). Dankzij 'deferred execution' (uitgestelde uitvoering) wordt de filtering pas uitgevoerd wanneer de collectie daadwerkelijk wordt geïtereerd (bijv. via `foreach` of `.ToList()`).*

### Over de vakken heen
In **SQL** correspondeert dit met de `WHERE`-clausule in een query. In **JavaScript/TypeScript** is dit identiek aan de `Array.prototype.filter()` methode.

### Codevoorbeeld
```csharp
// Filtert studenten die geslaagd zijn
var geslaagden = studentenLijst
    .Where(s => s.Score >= 10)
    .ToList();
```
