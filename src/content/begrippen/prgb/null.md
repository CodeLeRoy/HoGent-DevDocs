---
type: begrip
slug: "null"
titel: "Null / NULL"
beginletter: "N"
vak: "PRGB"
semester: "SEM1"
gerelateerde_vakken: ["PRGC#", "DBS", "WBD", "DB", "Programmeren Basis (C#)", "Web Development"]
tags: ["reference-types", "geheugen", "exceptions", "basisconcepten", "datatypes", "filteren"]
---

# Null / NULL

Het sleutelwoord **null** stelt in programmeertalen zoals C# een letterlijke waarde voor die aangeeft dat een reference type variabele naar geen enkel object of geheugenadres verwijst. Het is de standaard defaultwaarde voor alle niet-geïnitialiseerde referentietypes, zoals arrays, strings en eigen klassen. Wanneer men probeert een method of property aan te roepen via een variabele die de waarde `null` bevat, resulteert dit in een runtime `NullReferenceException`.

In een relationele databank (SQL / **DB**) is **`NULL`** een speciale waarde die aangeeft dat een gegeven ontbreekt, leeg is of onbekend is. Het is niet gelijk aan nul (`0`) of een lege tekststring (`''`), maar representeert de afwezigheid van een waarde.

### Over de vakken heen
* **C# (PRGB):** `null` duidt op de afwezigheid van een instantie of objectverwijzing. Vanaf recente C#-versies helpen zgn. nullable reference types (`string?`) om null-fouten te voorkomen. In C# gebruik je `??` (null-coalescing) wat in MySQL overeenkomt met de functie `COALESCE()`.
* **SQL (DB):** `NULL` geeft in databases aan dat een veld leeg is of dat de waarde onbekend is, wat resulteert in zgn. driewaardige logica (Three-Valued Logic). Omdat vergelijkingen met `NULL` (zoals `= NULL`) altijd onbekend opleveren, moet je in SQL controleren met de operatoren `IS NULL` of `IS NOT NULL`.
* **HTML/JS/TS (WEB1):** JavaScript en TypeScript kennen zowel `null` (expliciet leeg / afwezigheid van een objectverwijzing) als `undefined` (variabele gedeclareerd maar nog geen waarde gekregen).
* **Git (DW1):** Een lege commit of detached head is niet identiek aan null, maar conceptueel wijst een lege referentie nergens naar toe.

### Codevoorbeeld
```csharp
class Persoon { public string Naam { get; set; } }

Persoon p = null; // Variabele wijst naar geen enkel object in het geheugen

// Onderstaande instructie zal tijdens runtime crashen met een NullReferenceException:
// Console.WriteLine(p.Naam);

if (p != null)
{
    Console.WriteLine(p.Naam);
}
```

```sql
SELECT last_name, commission_pct
FROM employees
WHERE commission_pct IS NULL;
```
