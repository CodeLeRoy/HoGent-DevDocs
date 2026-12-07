---
type: begrip
slug: "object-georienteerd-programmeren"
titel: "Object-georiënteerd programmeren (OOP)"
beginletter: "O"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis 2", "Programmeren Gevorderd 1"]
tags: ["paradigma", "oop"]
---

# Object-georiënteerd programmeren (OOP)

OOP is een toonaangevend programmeerparadigma waarin een applicatie wordt gemodelleerd als een verzameling communicerende objecten. In tegenstelling tot functioneel programmeren worden data (attributen) en het bijhorende gedrag (methoden) binnen OOP onlosmakelijk aan elkaar gekoppeld.

### Over de vakken heen
Zowel **C#** als Java zijn primair objectgeoriënteerde talen; de principes van inkapseling, overerving en polymorfisme vormen de rode draad door de opleiding Graduaat Programmeren.

### Codevoorbeeld
```csharp
// Samenbundeling van data en gedrag in één entiteit
public class BankRekening 
{
    private decimal _saldo;
    public void Stort(decimal bedrag) => _saldo += bedrag;
}
```
