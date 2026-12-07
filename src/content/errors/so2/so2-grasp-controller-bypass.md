---
type: error
slug: "so2-grasp-controller-bypass"
foutcode: "Architectuurfout / Examenvalkuil: UI communiceert direct met interne domeinobjecten"
titel: "Omzeilen van de DomeinController (GRASP Controller schending)"
vak: "SO2"
semester: "SEM2"
gerelateerde_begrippen: ["controller-grasp", "information-expert", "low-coupling"]
tags: ["GRASP", "Domeinmodel", "Examenvalkuil"]
---

# Architectuurfout / Examenvalkuil: UI communiceert direct met interne domeinobjecten

### Waarom gebeurt dit?
Volgens de GRASP-richtlijnen en de gelaagde architectuur van SO2 mag de UI-laag (de View of het ViewModel) nooit rechtstreeks interne domeinobjecten zoals `Raster`, `Kasteel` of `Bewoner` manipuleren. Doet men dit wel, dan ontstaat sterke koppeling en verliest de `DomeinController` het overzicht over de systeemtoestand en bedrijfsregels.

### Hoe los je het meteen op?
Laat alle acties en opvragingen vanuit het ViewModel of de UI verlopen via de methoden van de `DomeinController`.

**❌ Fout (ViewModel manipuleert interne domeinklassen rechtstreeks):**
```csharp
// In ViewModel:
var raster = new Raster(10, 10);
raster.Kastelen.Add(new Kasteel(new Coordinate(1, 2), 3, Colors.Red)); // Schending van GRASP Controller & Creator!
```

**✅ Goed (alle interactie verloopt via de DomeinController):**
```csharp
// In ViewModel:
private readonly DomeinController _dc;
public KasteelViewModel(DomeinController dc) => _dc = dc;

[RelayCommand]
public void VoegKasteelToe()
{
    _dc.VoegKasteelToe(1, 2, 3); // DomeinController coördineert de aanmaak en validatie
}
```
