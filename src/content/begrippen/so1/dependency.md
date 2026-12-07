---
type: begrip
slug: "dependency"
titel: "Dependency (Afhankelijkheid)"
beginletter: "D"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis 2", "Softwareontwerp 2"]
tags: ["uml", "klassendiagram", "relaties"]
---

# Dependency

Een dependency is een zwakke, tijdelijke relatie waarbij klasse A functionaliteit van klasse B gebruikt, zonder dat klasse B als blijvend attribuut wordt bewaard. Dit gebeurt typisch wanneer een object van klasse B als methodeparameter wordt binnengehaald of lokaal wordt aangemaakt. In UML wordt dit getekend als een gestippelde pijl (`- - - >`).

### Over de vakken heen
In architectuurontwerp en **C#** streef je naar losse koppeling (loose coupling) door methoden afhankelijk te maken van interfaces (`IDataService`) in plaats van concrete implementaties.

### Codevoorbeeld
```csharp
public class ReportGenerator 
{
    // Dependency: ExcelExporter wordt tijdelijk als parameter gebruikt
    public void GenerateReport(ExcelExporter exporter) 
    {
        exporter.Export();
    }
}
```
