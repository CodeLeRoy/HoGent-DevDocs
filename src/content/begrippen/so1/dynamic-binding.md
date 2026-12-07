---
type: begrip
slug: "dynamic-binding"
titel: "Dynamic Binding (Laattijdige binding)"
beginletter: "D"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis 2", "Programmeren Gevorderd 1"]
tags: ["oop", "polymorfisme", "metamodel"]
---

# Dynamic Binding

Dynamic binding (of runtime binding) is het mechanisme waarbij pas tijdens de uitvoering van het programma wordt bepaald welke specifieke methode-implementatie wordt aangeroepen. Dit is onlosmakelijk verbonden met polymorfisme: de aanroep hangt af van het werkelijke objecttype in het geheugen, niet van het variabele-type.

### Over de vakken heen
In **C#** wordt dynamische binding geactiveerd door methoden als `virtual` te markeren in de basisklasse en als `override` in de subklasse, zodat de runtime weet dat hij in de vtable moet zoeken.

### Codevoorbeeld
```csharp
Figuur f = new Cirkel(); // Variabele is Figuur, concreet object is Cirkel
f.Teken(); // Dynamic binding: Cirkel.Teken() wordt pas runtime gekozen
```
