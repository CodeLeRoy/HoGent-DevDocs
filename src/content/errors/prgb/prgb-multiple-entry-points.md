---
type: error
slug: "prgb-multiple-entry-points"
foutcode: "CS0017"
titel: "Meerdere Main methods in hetzelfde project"
vak: "PRGB"
semester: "SEM1"
gerelateerde_begrippen: ["method", "klasse"]
tags: ["visual-studio", "compiler-error", "projectstructuur"]
---

# CS0017: Program has more than one entry point defined

### Waarom gebeurt dit?
In een C#-project mag er standaard slechts één actief opstartpunt zijn (`static void Main()`). Wanneer studenten voor verschillende oefeningen binnen hetzelfde Visual Studio-project meerdere `.cs`-bestanden aanmaken die elk een eigen `Main()`-method bevatten, weet de compiler niet welke routine als opstartpunt moet dienen.

### Hoe los je het meteen op?
Kies het gewenste opstartbestand via de projecteigenschappen:
1. Klik met de rechtermuisknop op het project in de **Solution Explorer** en kies **Properties**.
2. Navigeer naar het tabblad **Application**.
3. Selecteer bij **Startup object** de gewenste klasse met de volledig gekwalificeerde naam (bv. `MijnNamespace.Program`).

```csharp
// ❌ FOUT: Twee verschillende bestanden in hetzelfde project hebben een Main()
// Bestand Oefening1.cs:
class Program { static void Main() { /* ... */ } }

// Bestand Oefening2.cs:
class Oefening2 { static void Main() { /* ... */ } }

// ✅ GOED: Stel het 'Startup object' in via Project Properties, 
// of hernoem tijdelijke Main-methods naar een gewone hulp-method.
```
