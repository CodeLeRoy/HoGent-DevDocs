---
type: begrip
slug: "func-delegate"
titel: "Func Delegate"
beginletter: "F"
vak: "PRG1"
semester: "SEM2"
gerelateerde_vakken: ["C#", "LINQ"]
tags: ["csharp", "delegates", "generics", "linq"]
---

# Func Delegate

*Een `Func` is een generieke, ingebouwde delegate in C# die nul tot zestien invoerparameters kan accepteren en altijd één waarde retourneert. Het allerlaatste typeargument in de definitie geeft altijd het retourtype aan (bijvoorbeeld `Func<int, bool>` ontvangt een integer en levert een boolean op). `Func` vormt de syntactische ruggengraat voor filter- en transformatiebewerkingen in LINQ.*

### Over de vakken heen
In **LINQ** verwacht de `.Where()` methode een `Func<T, bool>` als selectiepredicaat. In **TypeScript** komt dit overeen met een functie-typedefinitie van de vorm `(param: T) => R`.

### Codevoorbeeld
```csharp
// Func die een string ontvangt en controleert of deze langer is dan 5 tekens
Func<string, bool> isLangWoord = s => s.Length > 5;

var langeWoorden = namenLijst.Where(isLangWoord);
```
