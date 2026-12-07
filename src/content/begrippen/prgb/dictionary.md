---
type: begrip
slug: "dictionary"
titel: "Dictionary"
beginletter: "D"
vak: "PRGB"
semester: "SEM1"
gerelateerde_vakken: ["PRGC#", "WBD", "DBS"]
tags: ["collecties", "generics", "key-value"]
---

# Dictionary

Een **`Dictionary<TKey, TValue>`** is een generieke collectieklasse waarin gegevens worden opgeslagen als paren van een unieke sleutel (*key*) en een bijhorende waarde (*value*). Het opzoeken, toevoegen en wijzigen van waarden gebeurt rechtstreeks op basis van de unieke sleutel in plaats van een numerieke index. Als men probeert een waarde uit te lezen met een sleutel die niet in de dictionary bestaat, werpt C# een `KeyNotFoundException` op.

### Over de vakken heen
* **C#:** Onderdeel van de namespace `System.Collections.Generic`. Biedt eigenschappen zoals `.Keys` en `.Values`.
* **HTML/JS/TS:** Komt overeen met het ingebouwde `Map`-object in ES6 JavaScript/TypeScript of met JSON key-value objecten (`Record<K, V>`).
* **SQL:** Komt conceptueel overeen met het opzoeken van een unieke primaire sleutel (`PRIMARY KEY`) en het ophalen van de bijbehorende kolomwaarde.
* **Git:** Git gebruikt intern hash-maps (key-value structuren) waarbij SHA-1 hashes fungeren als keys voor commits, trees en blobs.

### Codevoorbeeld
```csharp
// Aanmaken van een dictionary met telefoonnummer als key en naam als value
Dictionary<string, string> telefoonboek = new Dictionary<string, string>();

telefoonboek["555-8707"] = "Homer Simpson";
telefoonboek["555-3223"] = "Marge Simpson";

// Uitlezen aan de hand van de sleutel
string eigenaar = telefoonboek["555-8707"];
Console.WriteLine($"Nummer hoort bij: {eigenaar}");
```
