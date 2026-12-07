---
type: begrip
slug: "encapsulate-what-varies"
titel: "Encapsulate What Varies"
beginletter: "E"
vak: "PRG1"
semester: "SEM2"
gerelateerde_vakken: ["Object-Oriented Programming", "Design Patterns"]
tags: ["ontwerpprincipes", "encapsulatie", "polymorfisme"]
---

# Encapsulate What Varies

*Dit fundamentele ontwerpprincipe stelt dat onderdelen van een applicatie die onderhevig zijn aan verandering, geïsoleerd en ingekapseld moeten worden van de delen die stabiel blijven. Door variabele logica onder te brengen achter interfaces of in aparte klassen, blijft de rest van het systeem onaangetast wanneer vereisten veranderen. Dit minimaliseert de kans op ongewenste zijeffecten.*

### Over de vakken heen
Dit principe ligt aan de basis van bekende design patterns zoals het **Strategy Pattern** en **Factory Pattern** in **C#**. In **UML** herken je dit doordat variabele algoritmes worden ondergebracht in een aparte klassenhiërarchie onder een gedeelde interface.

### Codevoorbeeld
```csharp
// Variabel gedrag (btw-tarief per land) ingekapseld achter een interface:
public interface IPriceCalculator
{
    decimal CalculateTotal(decimal subtotal);
}

public class BelgianPriceCalculator : IPriceCalculator
{
    public decimal CalculateTotal(decimal subtotal) => subtotal * 1.21m;
}
```
