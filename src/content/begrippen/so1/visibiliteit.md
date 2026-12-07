---
type: begrip
slug: "visibiliteit"
titel: "Visibiliteit (Access Modifiers)"
beginletter: "V"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis 1", "Programmeren Basis 2"]
tags: ["oop", "uml", "inkapseling"]
---

# Visibiliteit

Visibiliteit (toegankelijkheid) bepaalt vanaf welke plaats in de code een attribuut, property of methode mag worden aangeroepen of gewijzigd. In UML-klassendiagrammen wordt public genoteerd met `+`, private met `-` en protected met `#`.

### Over de vakken heen
In **C#** dwing je hiermee data-encapsulatie af: velden worden standaard `private` gemaakt (zodat interne toestand beschermd blijft), terwijl gecontroleerde interactie verloopt via `public` methoden of properties.

### Codevoorbeeld
```csharp
public class Speler 
{
    private int _levenspunten;       // UML: - _levenspunten : int
    protected string TeamNaam;        // UML: # TeamNaam : string
    public void NeemSchade(int s)     // UML: + NeemSchade(s: int) : void
    {
        _levenspunten -= s;
    }
}
```
