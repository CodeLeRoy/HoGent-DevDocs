---
type: begrip
slug: "overerving"
titel: "Overerving (Inheritance / Generalisatie)"
beginletter: "O"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis 2", "Programmeren Gevorderd 1"]
tags: ["oop", "polymorfisme", "uml"]
---

# Overerving

Overerving is een kernmechanisme in OOP waarbij een subklasse (afgeleide klasse) automatisch alle members (velden, properties en methoden) van de basisklasse overneemt. Overerving mag enkel worden toegepast indien voldaan is aan de **100%-regel** en de **IS_EEN-regel**. In UML wordt overerving voorgesteld door een ononderbroken lijn met een grote, holle driehoekige pijlpunt gericht naar de basisklasse.

### Over de vakken heen
In **C#** schrijf je overerving met een dubbelepunt (`class Manager : Werknemer`). C# ondersteunt uitsluitend enkelvoudige overerving voor klassen, maar meervoudige realisatie van interfaces.

### Codevoorbeeld
```csharp
public class Figuur { public string Kleur { get; set; } }

// Cirkel IS EEN Figuur en erft alle eigenschappen over
public class Cirkel : Figuur 
{
    public double Straal { get; set; }
}
```
