---
type: error
slug: "prgb-key-not-found"
foutcode: "System.Collections.Generic.KeyNotFoundException"
titel: "Sleutel ontbreekt in Dictionary"
vak: "PRGB"
semester: "SEM1"
gerelateerde_begrippen: ["dictionary"]
tags: ["collecties", "dictionary", "runtime-exception"]
---

# System.Collections.Generic.KeyNotFoundException: 'The given key was not present in the dictionary.'

### Waarom gebeurt dit?
In tegenstelling tot een array (waar een ongeldig slot een `IndexOutOfRangeException` geeft), werpt een `Dictionary<TKey, TValue>` een `KeyNotFoundException` op zodra je een waarde probeert op te vragen via een sleutel die niet geregistreerd staat in de dictionary.

### Hoe los je het meteen op?
Controleer vooraf met `.ContainsKey(key)` of de sleutel bestaat, of gebruik de veilige method `.TryGetValue(key, out TValue waarde)`.

```csharp
Dictionary<string, int> woordNaarAantal = new Dictionary<string, int>();
woordNaarAantal["appel"] = 3;

// ❌ FOUT: "peer" zit niet in de dictionary (crasht met KeyNotFoundException)
int aantal = woordNaarAantal["peer"];

// ✅ GOED: controleer eerst of de sleutel aanwezig is
if (woordNaarAantal.ContainsKey("peer"))
{
    Console.WriteLine(woordNaarAantal["peer"]);
}
else
{
    Console.WriteLine("Sleutel niet gevonden.");
}
```
