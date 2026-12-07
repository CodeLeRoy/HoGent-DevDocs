---
type: begrip
slug: "method"
titel: "Method"
beginletter: "M"
vak: "PRGB"
semester: "SEM1"
gerelateerde_vakken: ["PRGC#", "WBD", "UML"]
tags: ["functies", "gedrag", "modulariteit"]
---

# Method

Een **method** is een afgebakend, benoemd codeblok binnen een klasse dat een specifieke taak uitvoert en het gedrag van een programma of object definieert. Methods kunnen invoergegevens ontvangen via parameters en optioneel een resultaat opleveren aan de oproepende code via een returnwaarde. Indien een method geen waarde teruggeeft, wordt het teruggeeftype aangeduid met het sleutelwoord `void`.

### Over de vakken heen
* **C#:** Kan behoren tot de klasse zelf (`static method`) of tot een specifieke instantie (`instance method`).
* **HTML/JS/TS:** In JavaScript noemt men dit een functie (`function`) of een arrow function (`() => {}`); binnen een class heet het eveneens een method.
* **SQL:** Komt conceptueel overeen met een *Stored Procedure* of een *Scalar/Table-Valued Function*.
* **UML/ERD:** Weergegeven in het onderste compartiment van een UML-klasseblok.

### Codevoorbeeld
```csharp
// Method die controleert of een jaartal een schrikkeljaar is
static bool IsSchrikkeljaar(int jaartal)
{
    return (jaartal % 400 == 0 || (jaartal % 4 == 0 && jaartal % 100 != 0));
}

// Aanroep van de method
bool resultaat = IsSchrikkeljaar(2024);
Console.WriteLine($"Is 2024 een schrikkeljaar?: {resultaat}");
```
