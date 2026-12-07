---
type: begrip
slug: "toestand"
titel: "Toestand (State)"
beginletter: "T"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis 1", "Programmeren Basis 2"]
tags: ["oop", "objecttheorie"]
---

# Toestand

De toestand (state) van een object omvat de actuele waarden van alle attributen die instanties van die klasse op een specifiek tijdstip dragen. Het is de klasse die strikt bepaalt welke waarden en datatypes zijn toegestaan.

### Over de vakken heen
In **C#** wordt de toestand bewaard in private velden en publieke properties. In een **relationele databank** komt de toestand van een entiteit overeen met de actuele kolomwaarden in een specifieke tabelrij.

### Codevoorbeeld
```csharp
// De toestand van 'tamagotchi' op dit moment:
tamagotchi.Hunger = 2;
tamagotchi.IsDirty = true;
tamagotchi.NeedsAttention = true;
```
