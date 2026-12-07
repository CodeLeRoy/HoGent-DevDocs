---
type: begrip
slug: "pure-fabrication"
titel: "Pure Fabrication (GRASP)"
beginletter: "P"
vak: "SO2"
semester: "SEM2"
gerelateerde_vakken: ["C#", "Architectuur", "SQL"]
tags: ["GRASP", "Patterns", "Architectuur"]
---

# Pure Fabrication (GRASP)

Een GRASP-ontwerppatroon waarbij een kunstmatige klasse wordt bedacht die geen concept uit het reële probleemdomein voorstelt, maar puur gecreëerd is om hoge cohesie en lage koppeling te ondersteunen. Typische voorbeelden zijn Repositories, Services en Factories.

### Over de vakken heen
Een kasteel of bewoner is een reëel domeinconcept; een `KasteelRepository` of `BewonerFactory` bestaat niet in het echte leven, maar is een technische uitvinding om het domein schoon te houden.

### Codevoorbeeld
```csharp
// Pure Fabrication: bestaat enkel om de aanmaaklogica van bewoners te bundelen
public static class BewonerFactory
{
    public static Bewoner MaakWillekeurigeBewoner()
    {
        return Random.Shared.Next(2) == 0 ? new Ridder("Lancelot") : new Kok("Pierre");
    }
}
```
