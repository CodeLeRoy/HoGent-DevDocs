---
type: begrip
slug: "enumeratie"
titel: "Enumeratie (Enum)"
beginletter: "E"
vak: "PRGB"
semester: "SEM1"
gerelateerde_vakken: ["PRGC#", "DBS", "UML"]
tags: ["datatypes", "type-safety", "keywords"]
---

# Enumeratie (Enum)

Een **enumeratie** (gedeclareerd met het sleutelwoord `enum`) is een waardetype dat bestaat uit een vaste verzameling van benoemde constante getallen. Het gebruik van enumeraties voorkomt het rondslingeren van betekenisloze "magische getallen" of foutgevoelige tekststrings in broncode. Hierdoor wordt de code leesbaarder en kan de compiler garanderen dat enkel geldige opties binnen het gedefinieerde bereik worden toegekend.

### Over de vakken heen
* **C#:** Typisch gedefinieerd met `enum Seizoen { Lente, Zomer, Herfst, Winter }` en sterk getypeerd.
* **HTML/JS/TS:** TypeScript ondersteunt volwaardige numerieke en string-`enum` constructies; in vanilla JavaScript worden hiervoor bevroren objecten (`Object.freeze`) gebruikt.
* **SQL:** Komt overeen met een `CHECK`-constraint op een kolom of een specifiek `ENUM`-datatype (zoals in MySQL of PostgreSQL).
* **UML/ERD:** Wordt in klassendiagrammen aangeduid met het stereotype `«enumeration»` boven de typenaam.

### Codevoorbeeld
```csharp
enum ConsoleKleurKeuze
{
    Succes,
    Waarschuwing,
    Fout
}

ConsoleKleurKeuze status = ConsoleKleurKeuze.Fout;
if (status == ConsoleKleurKeuze.Fout)
{
    Console.ForegroundColor = ConsoleColor.Red;
    Console.WriteLine("Er is een fatale fout opgetreden.");
    Console.ResetColor();
}
```
