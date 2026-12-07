---
type: begrip
slug: "gelaagde-architectuur"
titel: "Gelaagde Architectuur"
beginletter: "G"
vak: "PRG1"
semester: "SEM2"
gerelateerde_vakken: ["Software Architectuur", "C#", "SQL Server"]
tags: ["architectuur", "n-tier", "lagen", "separation-of-concerns"]
---

# Gelaagde Architectuur

*Een gelaagde architectuur (N-tier architecture) structureert een applicatie in logisch gescheiden niveaus, meestal bestaande uit de Presentatielaag (UI), de Domein-/Bedrijfslogica (BL) en de Datatoegangslaag (DL). Elke laag heeft een strikt afgebakende verantwoordelijkheid en communiceert enkel met direct aangrenzende lagen. Dit patroon verhoogt de onderhoudbaarheid, uitbreidbaarheid en onafhankelijke testbaarheid van de code.*

### Over de vakken heen
In C#-oplossingen zie je dit direct weerspiegeld in aparte projecten (`CityUI`, `CityBL`, `CityDL`). In **Web Development** correspondeert dit met de scheiding tussen Frontend, Backend API en Database.

### Codevoorbeeld
```csharp
// UI-laag communiceert met Business Logic via dependency injection:
ICityRepository repo = new CityRepository(connectionString); // DL
CityManager manager = new CityManager(repo);                 // BL
City stad = manager.GetCity(1);                              // UI aanroep
```
