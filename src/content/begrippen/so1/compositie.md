---
type: begrip
slug: "compositie"
titel: "Compositie"
beginletter: "C"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis 2", "Softwareontwerp 2", "SO2", "UML/ERD", "C#", "SQL"]
tags: ["uml", "klassendiagram", "relaties", "oop"]
---

# Compositie

Compositie is een sterke vorm van aggregatie waarbij het onderdeel (kind-object) qua levenscyclus volledig afhankelijk is van het samengestelde ouder-object (het geheel). Als het hoofdobject vernietigd wordt, verdwijnen automatisch ook alle samengestelde deelobjecten, en een onderdeel kan nooit tegelijk tot een ander geheel behoren. In UML wordt compositie aangeduid met een zwarte, gevulde ruit (`◆`).

### Over de vakken heen
* **UML (SO1 / SO2):** Aangeduid met een gevulde (zwarte) ruit (`◆`) aan de kant van het geheel.
* **C# (PRGB / PRG1 / SO2):** Het geheel (zoals `Huis` of `Raster`) maakt de onderdelen (zoals `Kamer` of interne `Coordinate`-cellen) zelf intern aan en beheert de volledige levenscyclus.
* **SQL (DB):** Komt in relationele databases overeen met een `ON DELETE CASCADE` foreign key relatie.

### Codevoorbeeld
```csharp
// Huis ◆—— Kamer: Een kamer bestaat niet zonder het huis (SO1)
public class Huis 
{
    private List<Kamer> _kamers = new List<Kamer>();
    public void VoegKamerToe(string naam) 
    {
        _kamers.Add(new Kamer(naam)); // Volledig gekoppelde levensduur
    }
}

// Raster ◆—— Coordinate: Raster beheert direct het bestaan van zijn interne cellen (SO2)
public class Raster
{
    private readonly List<Coordinate> _cellen = new();
}
```
