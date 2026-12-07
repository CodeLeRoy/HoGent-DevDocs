---
type: begrip
slug: "abstracte-klasse"
titel: "Abstracte klasse"
beginletter: "A"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis 2", "Programmeren Gevorderd 1", "SO2", "C#", "UML/ERD"]
tags: ["oop", "uml", "overerving", "polymorfisme"]
---

# Abstracte klasse

Een abstracte klasse is een klasse aangeduid met het keyword `abstract` waarvan je geen rechtstreekse objecten (instanties) kunt aanmaken met het `new`-sleutelwoord. Ze dient uitsluitend als overkoepelende blauwdruk of generalisatietype voor afgeleide subklassen en kan zowel afgewerkte methoden als abstracte methoden (zonder implementatie) bevatten die door subklassen moeten worden overschreven. In een UML-klassendiagram herken je een abstracte klasse aan een *cursieve* klassenaam of het stereotype `<<abstract>>`.

### Over de vakken heen
* **C# (PRGB / PRG1 / SO2):** Definieer je met het keyword `abstract class`. Waar een **interface** puur methodesignaturen bevat, kan een abstracte klasse in C# reeds gemeenschappelijke toestand (velden/state) en gedeeltelijk geïmplementeerd gedrag aanbieden aan subklassen.
* **UML (SO1 / SO2):** De naam van een abstracte klasse of abstracte methode wordt in een UML-klassendiagram *cursief* geschreven (of gemarkeerd met `<<abstract>>`).

### Codevoorbeeld
```csharp
// Voorbeeld uit het figuren-domein (SO1)
public abstract class Figuur 
{
    public abstract double BerekenOppervlakte(); // Abstracte member
}

// Voorbeeld uit de kasteelsimulatie (SO2)
public abstract class Bewoner
{
    public string Naam { get; set; }
    public Bewoner(string naam) => Naam = naam;
    public abstract void VoerActieUit(); // Verplicht te implementeren in subklasse
}
```
