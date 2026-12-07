---
type: begrip
slug: "reguliere-expressie"
titel: "Reguliere Expressie (RegEx)"
beginletter: "R"
vak: "DW2"
semester: "SEM2"
gerelateerde_vakken: ["Programmeren C#", "Webtechnologie"]
tags: ["regex", "pcre", "validatie", "tekstverwerking"]
---

# Reguliere Expressie (RegEx)

*Een gestructureerde tekenreeks die een formeel zoekpatroon beschrijft om tekst mee te valideren, doorzoeken of vervangen. Met behulp van metakarakters, bereiken (`[a-z]`) en multipliers (`*`, `+`, `?`) kan complexe data zoals e-mailadressen of datums worden gecontroleerd. De meest gebruikte en krachtigste variant is PCRE (Perl-Compatible Regular Expressions).*

### Over de vakken heen
In C# gebruikt via de `System.Text.RegularExpressions.Regex`-klasse voor modelvalidatie; in SQL toegepast via de `REGEXP`-operator in queries.

### Codevoorbeeld
```csharp
// Eenvoudige e-mailvalidatie in C#
using System;
using System.Text.RegularExpressions;

string pattern = @"^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$";
bool isValid = Regex.IsMatch("student@hogent.be", pattern);
Console.WriteLine(isValid); // True
```
