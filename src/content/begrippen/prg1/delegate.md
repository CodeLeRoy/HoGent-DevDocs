---
type: begrip
slug: "delegate"
titel: "Delegate"
beginletter: "D"
vak: "PRG1"
semester: "SEM2"
gerelateerde_vakken: ["C#", "JavaScript / TypeScript"]
tags: ["csharp", "delegates", "typesafety", "callbacks"]
---

# Delegate

*Een delegate in C# is een typesafe verwijzing (pointer) naar een methode met een specifieke signatuur en retourwaarde. Het stelt ontwikkelaars in staat om methoden als argumenten mee te geven aan andere functies, callbacks te registreren en het publisher-subscriber patroon te implementeren. Omdat delegates reference types zijn, bewaakt de compiler streng dat de types en parameters exact kloppen.*

### Over de vakken heen
In **C#** vormen delegates het fundament onder LINQ en events. In **JavaScript/TypeScript** zijn functies first-class citizens en kunnen ze rechtstreeks als argument worden doorgegeven; in C# verzorgt het `delegate`-type de statische typeveiligheid tijdens compilatie.

### Codevoorbeeld
```csharp
// 1. Declaratie van de delegate-signatuur
public delegate void PrintDelegate(int value);

// 2. Toewijzen van een compatibele methode
PrintDelegate del = PrintNumber;

// 3. Uitvoeren van de methode via de delegate
del(250);
```
