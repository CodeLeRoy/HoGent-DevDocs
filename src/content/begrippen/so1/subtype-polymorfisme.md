---
type: begrip
slug: "subtype-polymorfisme"
titel: "Subtype Polymorfisme"
beginletter: "S"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis 2", "Programmeren Gevorderd 1"]
tags: ["oop", "polymorfisme", "overerving"]
---

# Subtype Polymorfisme

Subtype polymorfisme treedt op wanneer een type Y wordt gedefinieerd als een afgeleid subtype van X, waardoor instanties van Y overal kunnen worden gebruikt waar een instantie van type X wordt verwacht. De toewijzing `X obj = new Y();` is hierbij typeveilig.

### Over de vakken heen
In **C#** stelt dit mechanisme je in staat om met interfaces en abstracte klassen flexibele ontwerppatronen te bouwen (zoals het Strategy Pattern), waarbij je algoritmen tijdens runtime kunt inpluggen.

### Codevoorbeeld
```csharp
// Cursusvoorbeeld Strategy: StaffelKorting als IKortingStrategie
IKortingStrategie strategie = new StaffelKorting();
decimal korting = strategie.GetKortingsbedrag(120m);
```
