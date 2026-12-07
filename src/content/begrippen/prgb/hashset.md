---
type: begrip
slug: "hashset"
titel: "HashSet"
beginletter: "H"
vak: "PRGB"
semester: "SEM1"
gerelateerde_vakken: ["PRGC#", "DBS"]
tags: ["collecties", "generics", "wiskunde"]
---

# HashSet

Een **`HashSet<T>`** is een generieke collectieklasse die een ongeordende verzameling van unieke elementen voorstelt. Dubbele waarden worden door een HashSet automatisch geweigerd en genegeerd. Bovendien is een HashSet geoptimaliseerd voor extreem snelle lidmaatschapstesten (`Contains`), omdat intern gebruik wordt gemaakt van hashing in plaats van lineair zoeken.

### Over de vakken heen
* **C#:** Gedefinieerd in `System.Collections.Generic`. Elementen hebben geen vaste indexpositie zoals in een array of `List<T>`.
* **HTML/JS/TS:** Komt direct overeen met het `Set`-object in modern JavaScript en TypeScript.
* **SQL:** Komt overeen met het concept van een `DISTINCT`-resultatenset of een kolom met een `UNIQUE`-constraint.
* **UML/ERD:** Wordt in UML gemodelleerd als een associatie met de eigenschap `{unique}`.

### Codevoorbeeld
```csharp
HashSet<string> uniekeNamen = new HashSet<string>();

uniekeNamen.Add("Jan");
uniekeNamen.Add("Piet");
uniekeNamen.Add("Jan"); // Wordt genegeerd: 'Jan' zit reeds in de verzameling

Console.WriteLine($"Aantal unieke namen: {uniekeNamen.Count}"); // Geeft 2
```
