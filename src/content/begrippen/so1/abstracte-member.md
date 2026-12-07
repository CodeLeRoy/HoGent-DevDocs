---
type: begrip
slug: "abstracte-member"
titel: "Abstracte member"
beginletter: "A"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis 2", "Programmeren Gevorderd 1"]
tags: ["oop", "polymorfisme", "methoden"]
---

# Abstracte member

Een abstracte member is een methode of property in een abstracte klasse die zelf nog geen implementatie (codeblok) bevat. Het legt contractueel vast dat elke concrete subklasse verplicht is om dit gedrag zelf uit te werken. Hierdoor kan de buitenwereld deze methode al aanroepen op het niveau van de abstracte basisklasse.

### Over de vakken heen
In **C#** gebruik je het sleutelwoord `abstract` bij de methodedeclaratie in de basisklasse, en ben je in de afgeleide klasse verplicht om dit gedrag te overschrijven met het sleutelwoord `override`.

### Codevoorbeeld
```csharp
public abstract class Werknemer 
{
    // Geen body met accolades; implementatie is verplicht in subklassen
    public abstract decimal BerekenLoon(); 
}
```
