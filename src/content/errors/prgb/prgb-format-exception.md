---
type: error
slug: "prgb-format-exception"
foutcode: "System.FormatException"
titel: "Foutieve invoer bij numerieke conversie"
vak: "PRGB"
semester: "SEM1"
gerelateerde_begrippen: ["tryparse", "variabele"]
tags: ["conversies", "input", "runtime-exception"]
---

# System.FormatException: 'Input string was not in a correct format.'

### Waarom gebeurt dit?
Wanneer methodes zoals `int.Parse()` of `Convert.ToInt32()` worden gebruikt om tekst van de console (`Console.ReadLine()`) om te zetten naar een getal, verwacht de runtime uitsluitend geldige cijfers. Als de gebruiker letters, leestekens, spaties of een lege regel invoert, crasht het programma onmiddellijk.

### Hoe los je het meteen op?
Gebruik nooit blind `int.Parse()` op ongevalideerde gebruikersinvoer; gebruik altijd `int.TryParse()` (of `double.TryParse()`) in combinatie met een herhalingslus of validatiestructuur.

```csharp
Console.Write("Geef uw leeftijd op: ");
string input = Console.ReadLine();

// ❌ FOUT: crasht als de gebruiker per ongeluk "twaalf" of niets intikt
int leeftijd = int.Parse(input);

// ✅ GOED: robuust opvangen zonder crash via TryParse
if (int.TryParse(input, out int geldigeLeeftijd))
{
    Console.WriteLine($"Leeftijd: {geldigeLeeftijd}");
}
else
{
    Console.WriteLine("Ongeldige invoer! Voer een geheel getal in.");
}
```
