---
type: begrip
slug: "redefinition"
titel: "Redefinition (Method Overriding)"
beginletter: "R"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis 2"]
tags: ["oop", "polymorfisme", "overerving"]
---

# Redefinition

Redefinition (herdefiniëren of overriding) is het mechanisme waarbij een subklasse de geërfde implementatie van een member van zijn basisklasse overschrijft met eigen, specifiek gedrag. In een UML-klassendiagram wordt dit aangeduid door de member opnieuw expliciet in de subklasse te vermelden.

### Over de vakken heen
In **C#** vereist redefinition dat de basisklasse de methode als `virtual` of `abstract` markeert en dat de subklasse expliciet het sleutelwoord `override` hanteert.

### Codevoorbeeld
```csharp
public class Dier 
{
    public virtual void MaakGeluid() => Console.WriteLine("Geluid");
}

public class Hond : Dier 
{
    public override void MaakGeluid() => Console.WriteLine("Woef!"); // Redefinition
}
```
