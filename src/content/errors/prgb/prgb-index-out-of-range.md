---
type: error
slug: "prgb-index-out-of-range"
foutcode: "System.IndexOutOfRangeException"
titel: "Index buiten de grenzen van de array of string"
vak: "PRGB"
semester: "SEM1"
gerelateerde_begrippen: ["array", "for-loop"]
tags: ["arrays", "strings", "runtime-exception", "examenvalkuil"]
---

# System.IndexOutOfRangeException: 'Index was outside the bounds of the array.'

### Waarom gebeurt dit?
Deze uitzondering treedt op wanneer je via de indexeerders (`[...]`) een positie probeert aan te spreken die niet bestaat. Omdat arrays en strings in C# nul-gebaseerd (*0-based*) zijn, loopt een array met lengte `N` van index `0` tot en met `N - 1`. Veelgemaakte fouten zijn het opvragen van een negatieve index (zoals `-1`) of itereren met `<= array.Length` in plaats van `< array.Length`.

### Hoe los je het meteen op?
Zorg dat de index altijd strikt kleiner is dan `.Length` en groter dan of gelijk aan `0`.

```csharp
string[] dagen = { "ma", "di", "wo", "do", "vr" };

// ❌ FOUT: dagen.Length is 5, dus index 5 bestaat niet (crasht met IndexOutOfRangeException)
for (int i = 0; i <= dagen.Length; i++)
{
    Console.WriteLine(dagen[i]);
}

// ✅ GOED: gebruik de strikte kleiner-dan operator (<)
for (int i = 0; i < dagen.Length; i++)
{
    Console.WriteLine(dagen[i]);
}
```
