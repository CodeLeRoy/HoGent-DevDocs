---
type: begrip
slug: "gedrag"
titel: "Gedrag (Behavior / Methoden)"
beginletter: "G"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis 1", "Programmeren Basis 2"]
tags: ["oop", "uml", "klassen"]
---

# Gedrag

Gedrag beschrijft de verzameling acties, bewerkingen en transformaties die een object kan uitvoeren. Het gedrag wordt gedefinieerd door de methoden in de klasse en bepaalt hoe de toestand van het object kan evolueren.

### Over de vakken heen
In **C#** schrijf je methoden met een visibiliteit, returntype en parameternaam; in UML noteer je dit in het derde compartiment als `+ Methode(param: type): returnType`.

### Codevoorbeeld
```csharp
public class KauwgomAutomaat 
{
    // Gedrag om toestand gecontroleerd aan te passen
    public void VulBij(int aantalBallen) 
    {
        _aantalBallen += aantalBallen;
    }
}
```
