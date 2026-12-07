---
type: begrip
slug: "reference-type"
titel: "Reference Type"
beginletter: "R"
vak: "PRGB"
semester: "SEM1"
gerelateerde_vakken: ["PRGC#", "SYS"]
tags: ["geheugen", "pointers", "datatypes"]
---

# Reference Type

Een **reference type** is een datatype waarbij een variabele niet rechtstreeks de data zelf bevat, maar een verwijzing (geheugenadres) bijhoudt naar de locatie op de heap waar het object is opgeslagen. Voorbeelden in C# zijn klassen, arrays, collecties en strings. Wanneer een reference type als argument aan een method wordt doorgegeven of wordt gekopieerd naar een andere variabele, wordt enkel het adres gekopieerd, waardoor beide variabelen naar exact hetzelfde object wijzen.

### Over de vakken heen
* **C#:** Staat tegenover *value types* (zoals `int`, `double`, `bool`, `struct`), die hun waarde rechtstreeks op de stack opslaan en bij toekenning een fysieke kopie van de waarde maken.
* **HTML/JS/TS:** In JavaScript zijn objecten, functies en arrays allemaal reference types; primitives (number, string, boolean) zijn value types.
* **SQL:** SQL kent geen pointers of referenties op geheugenniveau; relaties tussen rijen worden gelegd via numerieke of tekstuele sleutels (*Foreign Keys*).
* **Git:** Een branch in Git werkt conceptueel als een reference: het is slechts een lichtgewicht pointer naar een specifieke commit-hash.

### Codevoorbeeld
```csharp
int[] origineel = { 10, 20, 30 };
int[] referentie = origineel; // Kopieert enkel het geheugenadres!

referentie = 99;

// Omdat beide naar dezelfde array wijzen, toont origineel nu ook 99
Console.WriteLine(origineel); // 99
```
