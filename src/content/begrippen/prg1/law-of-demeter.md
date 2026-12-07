---
type: begrip
slug: "law-of-demeter"
titel: "Law of Demeter"
beginletter: "L"
vak: "PRG1"
semester: "SEM2"
gerelateerde_vakken: ["Object-Oriented Programming", "Clean Code"]
tags: ["ontwerpprincipes", "losse-koppeling", "law-of-demeter"]
---

# Law of Demeter

*De Law of Demeter (ook bekend als het Principle of Least Knowledge) stelt dat een module of object alleen mag communiceren met zijn directe relaties: zichzelf, zijn parameters, door hem aangemaakte objecten of directe componenten. Een object mag niet 'door' andere objecten heen navigeren om dieperliggende eigenschappen of methoden aan te roepen (vermijd lange method chains zoals `a.GetB().GetC().DoSomething()`). Dit beschermt de inkapseling en verkleint afhankelijkheden.*

### Over de vakken heen
In refactoring en code quality geldt een overtreding van Demeter als een 'code smell' (vaak aangeduid als 'train wreck code'). In **UML** leidt het volgen van deze wet tot minder onderlinge koppelingslijnen tussen klassen.

### Codevoorbeeld
```csharp
// ❌ Overtreding van Law of Demeter:
// terminal.Containers[id].GetProducts()[p].Prijs;

// ✅ Oplossing: Vraag de container direct om zijn totale waarde te berekenen
double waarde = terminal.BerekenWaardeVanContainer(containerId);
```
