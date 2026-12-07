---
type: begrip
slug: "controller-grasp"
titel: "Controller (GRASP)"
beginletter: "C"
vak: "SO2"
semester: "SEM2"
gerelateerde_vakken: ["C#", "UML/ERD", "HTML/JS/TS"]
tags: ["GRASP", "Architectuur", "Domeinmodel"]
---

# Controller (GRASP)

Een GRASP-ontwerpprincipe dat dicteert welk object de verantwoordelijkheid krijgt om systeemberichten of acties van buiten de domeinlaag (zoals UI-events) als eerste te ontvangen en te coördineren. Dit voorkomt dat UI-componenten direct bedrijfslogica gaan bevatten en bundelt applicatiestromen in een centrale facade (zoals een DomeinController).

### Over de vakken heen
In **ASP.NET Core** en backend webontwikkeling vind je dit letterlijk terug als de *Controller* in MVC/API's. In SO2 gebruiken we een `DomeinController` die de brug vormt tussen UI (XAML/Console) en de domeinobjecten.

### Codevoorbeeld
```csharp
public class DomeinController
{
    private Raster _raster;
    public void StartNieuweSimulatie(int breedte, int hoogte) => _raster = new Raster(breedte, hoogte);
    public void VoegKasteelToe(int x, int y, int aantalBewoners) => _raster.PlaatsKasteel(x, y, aantalBewoners);
}
```
