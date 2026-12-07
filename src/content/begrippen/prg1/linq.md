---
type: begrip
slug: "linq"
titel: "LINQ (Language Integrated Query)"
beginletter: "L"
vak: "PRG1"
semester: "SEM2"
gerelateerde_vakken: ["C#", "SQL Server"]
tags: ["linq", "collections", "queries", "csharp"]
---

# LINQ (Language Integrated Query)

*LINQ is een krachtige set taalextensies in C# waarmee verzamelingen van gegevens op een uniforme, declaratieve en typesafe manier kunnen worden doorzocht en getransformeerd. Ontwikkelaars kunnen queries formuleren met **Query Syntax** (geïnspireerd op SQL) of **Method Syntax** (met fluent extensiemethoden en lambda-expressies). LINQ zorgt ervoor dat syntax- en typefouten direct tijdens compilatie worden gedetecteerd.*

### Over de vakken heen
In **SQL** gebruik je `SELECT ... FROM ... WHERE ... ORDER BY`; met LINQ pas je exact dezelfde bewerkingen rechtstreeks toe op C# objectenverzamelingen (`IEnumerable<T>`).

### Codevoorbeeld
```csharp
// LINQ Method Syntax met filtering en sortering
var actieveStudenten = studenten
    .Where(s => s.IsActief && s.Leeftijd >= 18)
    .OrderBy(s => s.Naam)
    .ToList();
```
