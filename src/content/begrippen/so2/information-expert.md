---
type: begrip
slug: "information-expert"
titel: "Information Expert (GRASP)"
beginletter: "I"
vak: "SO2"
semester: "SEM2"
gerelateerde_vakken: ["C#", "UML/ERD"]
tags: ["GRASP", "Verantwoordelijkheid", "OO"]
---

# Information Expert (GRASP)

Het basisprincipe binnen GRASP voor het toekennen van verantwoordelijkheden: leg een taak of berekening neer bij de klasse die over de benodigde informatie beschikt om die taak uit te voeren. Dit voorkomt dat andere klassen getters moeten aanroepen om extern berekeningen te maken.

### Over de vakken heen
Dit principe ondersteunt direct goede **encapsulatie**. In databaseontwerp berekent een query vaak data ter plekke; in OO verhuist de logica naar het object met de velden (`Tell, Don't Ask`).

### Codevoorbeeld
```csharp
public class Kasteel
{
    public List<Bewoner> Bewoners { get; } = new();

    // Kasteel is de Information Expert om te bepalen of het bewoond is
    public bool IsBewoond() => Bewoners.Count > 0;
}
```
