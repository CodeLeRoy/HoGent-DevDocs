---
type: begrip
slug: "list"
titel: "`List<T>`"
beginletter: "L"
vak: "PRGB"
semester: "SEM1"
gerelateerde_vakken: ["PRGC#", "WBD", "DBS"]
tags: ["collecties", "generics", "datastructuren"]
---

# `List<T>`

Een **`List<T>`** is een dynamische, generieke collectieklasse die een geordende rij van elementen van type `T` bijhoudt. In tegenstelling tot een traditionele array kan een `List<T>` automatisch krimpen of groeien wanneer elementen worden toegevoegd via `.Add()` of verwijderd via `.Remove()`. Omdat intern een array wordt gebruikt, is het direct opvragen van elementen via hun index quasi ogenblikkelijk.

### Over de vakken heen
* **C#:** Vervangt arrays in de overgrote meerderheid van zakelijke toepassingen vanwege de flexibiliteit en ingebouwde hulpfuncties.
* **HTML/JS/TS:** Komt exact overeen met het standaard `Array`-object in JavaScript en TypeScript (`let lijst: number[] = [];`).
* **SQL:** Vergelijkbaar met het resultaat van een geordende SQL-query (`SELECT ... ORDER BY`).
* **UML/ERD:** Wordt gemodelleerd als een associatie met multipliciteit `*` en de eigenschap `{ordered}`.

### Codevoorbeeld
```csharp
// Aanmaken van een dynamische lijst van gehele getallen
List<int> scores = new List<int>();

scores.Add(14);
scores.Add(18);
scores.Add(12);

Console.WriteLine($"Eerste score: {scores}");
Console.WriteLine($"Totaal geregistreerde scores: {scores.Count}");
```
