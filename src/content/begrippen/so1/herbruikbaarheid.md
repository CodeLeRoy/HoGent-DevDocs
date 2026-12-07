---
type: begrip
slug: "herbruikbaarheid"
titel: "Herbruikbaarheid (Reusability)"
beginletter: "H"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis 2", "Programmeren Gevorderd 1"]
tags: ["kwaliteitsfactoren", "architectuur"]
---

# Herbruikbaarheid

Herbruikbaarheid is een interne kwaliteitsfactor die aangeeft in welke mate softwareonderdelen zonder grote aanpassingen opnieuw kunnen worden ingezet in andere delen van het systeem of in nieuwe projecten. Goed gedocumenteerde klassen met heldere interfaces voorkomen dubbel werk en inconsistente logica.

### Over de vakken heen
In latere semesters ontwerp je herbruikbare class libraries (.NET NuGet packages) voor centrale logging, authenticatie of validatie die door zowel web-, console- als mobiele applicaties worden aangesproken.

### Codevoorbeeld
```csharp
// Herbruikbare validatiemethode conform cursusrichtlijnen
public static class Validator 
{
    public static bool IsGeldigEmail(string email) => email.Contains("@");
}
```
