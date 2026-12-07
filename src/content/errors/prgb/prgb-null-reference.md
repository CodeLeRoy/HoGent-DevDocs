---
type: error
slug: "prgb-null-reference"
foutcode: "System.NullReferenceException"
titel: "Aanroep op een object dat null is"
vak: "PRGB"
semester: "SEM1"
gerelateerde_begrippen: ["null", "object", "klasse", "reference-type"]
tags: ["oop", "geheugen", "runtime-exception", "examenvalkuil"]
---

# System.NullReferenceException: 'Object reference not set to an instance of an object.'

### Waarom gebeurt dit?
Een variabele van een referentietype (zoals een klasse-instantie of array) bevat de beginwaarde `null` zolang er geen geheugen voor is gereserveerd. Als je vervolgens een method, property of veld probeert aan te spreken via de punt-notatie (`variabele.Method()`), crasht het programma omdat de runtime geen achterliggend object vindt. Een typische examenvalkuil is een array van objecten declareren (`new Persoon`) en vergeten om elk individueel slot afzonderlijk met `new Persoon()` te vullen.

### Hoe los je het meteen op?
Initialiseer het object altijd met `new` voordat je methods of properties aanspreekt, of controleer expliciet op `null`.

```csharp
class Persoon
{
    public string Naam { get; set; }
}

// ❌ FOUT: p wijst nergens naar (null), p.Naam crasht tijdens runtime
Persoon p = null;
Console.WriteLine(p.Naam);

// ✅ GOED: instantieer het object eerst met new
Persoon p = new Persoon();
p.Naam = "Jan";
Console.WriteLine(p.Naam);
```
