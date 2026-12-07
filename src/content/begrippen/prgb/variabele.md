---
type: begrip
slug: "variabele"
titel: "Variabele"
beginletter: "V"
vak: "PRGB"
semester: "SEM1"
gerelateerde_vakken: ["PRGC#", "WBD", "DBS"]
tags: ["basis", "geheugen", "declaratie"]
---

# Variabele

Een **variabele** is een benoemde opslagplaats in het werkgeheugen waarin een programma tijdelijk informatie kan bewaren en wijzigen tijdens de uitvoering. Elke variabele in C# heeft een vast datatype (zoals `int`, `double`, `string` of `bool`), dat bepaalt wat voor soort data bewaard mag worden en welke bewerkingen erop toegelaten zijn. Variabelen hebben een afgebakende geldigheid (scope) die begint bij hun declaratie en eindigt aan het einde van het omsluitende codeblok.

### Over de vakken heen
* **C#:** Strikt statisch getypeerd; namen worden bij conventie geschreven in camelCasing (bv. `gemiddeldeLeeftijd`).
* **HTML/JS/TS:** In JavaScript declareert men variabelen met `let` of `const` (dynamisch getypeerd); TypeScript voegt hier optionele statische type-annotaties aan toe (`let naam: string`).
* **SQL:** In procedurale SQL declareert men variabelen met een `@`-prefix (bijvoorbeeld `DECLARE @Aantal INT;`).
* **Git:** Git bewaart omgevingsvariabelen (zoals `GIT_AUTHOR_NAME` en `GIT_COMMITTER_DATE`) die het programmaverloop tijdens commits beïnvloeden.

### Codevoorbeeld
```csharp
// Declaratie en toekenning (initialisatie)
string voornaam = "Jan";
int geboortejaar = 2002;

// Berekening en toekenning aan een nieuwe variabele
int huidigeLeeftijd = DateTime.Today.Year - geboortejaar;

Console.WriteLine($"{voornaam} is circa {huidigeLeeftijd} jaar oud.");
```
