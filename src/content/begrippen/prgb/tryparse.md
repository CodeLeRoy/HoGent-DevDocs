---
type: begrip
slug: "tryparse"
titel: "TryParse"
beginletter: "T"
vak: "PRGB"
semester: "SEM1"
gerelateerde_vakken: ["PRGC#", "WBD"]
tags: ["conversies", "robuustheid", "foutafhandeling"]
---

# TryParse

**TryParse** is een ingebouwde statische conversiemethod (beschikbaar op o.a. `int`, `double` en `DateTime`) die tekst op een veilige manier probeert om te zetten naar een numeriek type zonder dat het programma crasht bij ongeldige invoer. De method geeft een boolean terug die aangeeft of de conversie gelukt is (`true`) of mislukt (`false`). De geconverteerde waarde wordt via een `out`-parameter teruggestuurd naar de oproeper.

### Over de vakken heen
* **C#:** Het superieure alternatief voor `Parse()` of `Convert.ToInt32()`, omdat het het opwerpen van dure `FormatException` runtime-crashes voorkomt.
* **HTML/JS/TS:** JavaScript kent `parseInt()` en `parseFloat()`, die bij ongeldige tekst `NaN` opleveren en handmatig gecontroleerd worden met `isNaN()`.
* **SQL:** Komt overeen met de T-SQL functie `TRY_PARSE()` of `TRY_CAST()`, die `NULL` oplevert bij een ongeldige dataconversie in plaats van de transactie te stoppen.
* **Git:** Inputvalidatie in shellscripts voor Git-hooks gebruikt reguliere expressies om strings te verifiëren alvorens ze als commit-id of versienummer te parsen.

### Codevoorbeeld
```csharp
Console.Write("Geef uw leeftijd op: ");
string input = Console.ReadLine();

int leeftijd;
bool isGeldig = int.TryParse(input, out leeftijd);

if (isGeldig)
{
    Console.WriteLine($"Geldige invoer! U bent {leeftijd} jaar.");
}
else
{
    Console.WriteLine("Ongeldige invoer: gelieve een geheel getal in te tikken.");
}
```
