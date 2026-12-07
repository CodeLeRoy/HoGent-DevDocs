---
type: begrip
slug: "open-closed-principle"
titel: "Open/Closed Principle (OCP)"
beginletter: "O"
vak: "PRG1"
semester: "SEM2"
gerelateerde_vakken: ["Ontwerpprincipes (SOLID)", "C#"]
tags: ["solid", "ocp", "ontwerpprincipes"]
---

# Open/Closed Principle (OCP)

*Het Open/Closed Principle stelt dat software-entiteiten (klassen, modules en functies) open moeten zijn voor uitbreiding, maar gesloten voor modificatie. Dit betekent dat je nieuw gedrag aan een systeem moet kunnen toevoegen zonder dat je reeds bestaande, geteste broncode hoeft aan te passen. Dit principe wordt typisch gerealiseerd met interfaces, overerving en polymorfisme.*

### Over de vakken heen
OCP is de 'O' uit de **SOLID**-principes. In **C#** voorkomt het dat methoden volstromen met complexe `switch-case`-structuren die bij elke nieuwe optie gewijzigd moeten worden; in plaats daarvan voeg je een nieuwe klasse toe die een bestaande interface implementeert.

### Codevoorbeeld
```csharp
// Open voor uitbreiding via een nieuwe interface-implementatie:
public class KortingVoorStudenten : IKortingRegel
{
    public decimal BerekenKorting(decimal bedrag) => bedrag * 0.15m;
}
// De centrale Kassa-klasse hoeft niet herschreven of gewijzigd te worden!
```
