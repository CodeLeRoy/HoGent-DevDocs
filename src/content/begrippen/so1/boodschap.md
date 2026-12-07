---
type: begrip
slug: "boodschap"
titel: "Boodschap (Message)"
beginletter: "B"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis 2"]
tags: ["oop", "objecttheorie"]
---

# Boodschap

Een boodschap is het communicatiemiddel waarmee objecten binnen een objectgeoriënteerd systeem met elkaar samenwerken. Een boodschap bestaat uit een naam (de selector) en eventuele argumenten, en valt uiteen in een vraag (**query**) of een opdracht (**command**).

### Over de vakken heen
In programmeertalen zoals **C#** en Java stuur je een boodschap door een methode aan te roepen op een instantie via de punt-operator (`object.Methode(argument)`).

### Codevoorbeeld
```csharp
// Boodschap 'Verkort' (selector) met argument '7' verzonden naar het Evenement-object
gentseFeesten.Verkort(7);
```
