---
type: begrip
slug: "using-statement"
titel: "Using-statement"
beginletter: "U"
vak: "PRGB"
semester: "SEM1"
gerelateerde_vakken: ["PRGC#", "DBS"]
tags: ["resources", "geheugenbeheer", "keywords"]
---

# Using-statement

Het **using-statement** (niet te verwarren met de `using directive` bovenaan een bronbestand) is een controlestructuur die garandeert dat externe, schaarse systeembronnen na gebruik automatisch en onmiddellijk worden vrijgegeven. Het statement kan uitsluitend worden gebruikt met klassen die de `IDisposable` interface implementeren (zoals `StreamReader` of databaseconnecties). Achter de schermen vertaalt de compiler dit naar een robuust `try-finally` construct.

### Over de vakken heen
* **C#:** Cruciaal bij file-interactie en databases om te voorkomen dat bestanden gelockt blijven door actieve processen.
* **HTML/JS/TS:** TypeScript/ECMAScript heeft met `using` (Explicit Resource Management) en `Symbol.dispose` recent een identiek concept geïntroduceerd.
* **SQL:** In SQL-verbindingen vanuit code garandeert een `using`-blok dat de fysieke connectie met de databaseserver direct wordt gesloten en terugkeert naar de connection pool.
* **Git:** Bij het schrijven naar de Git-index en objectendatabase zorgen lockfiles en automatische resource release ervoor dat repository's niet corrupt raken.

### Codevoorbeeld
```csharp
// using-statement blok dat garandeert dat de stream ontgrendeld wordt
using (StreamWriter sw = new StreamWriter("logboek.txt", append: true))
{
    sw.WriteLine($"Actie uitgevoerd op {DateTime.Now}");
} // Hier wordt Dispose/Close gegarandeerd uitgevoerd, ook bij runtimefouten
```
