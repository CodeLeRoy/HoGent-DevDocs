---
type: begrip
slug: "ram"
titel: "RAM (Random Access Memory)"
beginletter: "R"
vak: "DW1"
semester: "SEM1"
gerelateerde_vakken: ["Computerarchitectuur", "Programmeren Basis"]
tags: ["hardware", "geheugen", "performantie"]
---

# RAM (Random Access Memory)

*RAM is het primaire, vluchtige (volatile) werkgeheugen waarin geopende applicaties, data en delen van het besturingssysteem worden geladen voor directe toegang door de processor. Zodra de voedingsspanning wegvalt of de computer wordt uitgeschakeld, verdwijnt alle opgeslagen data onherroepelijk.*

### Over de vakken heen
In **C#** worden instanties van klassen (objecten) gealloceerd op de *Managed Heap* in het RAM-geheugen. De .NET *Garbage Collector* ruimt objecten automatisch op zodra ze niet langer bereikbaar zijn, zodat het RAM-geheugen niet overbelast raakt.

### Codevoorbeeld
```cmd
:: Toon de totale hoeveelheid beschikbaar fysiek geheugen via CMD
systeminfo | findstr /C:"Total Physical Memory"
```
