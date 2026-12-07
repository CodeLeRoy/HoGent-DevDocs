---
type: error
slug: "so2-ui-not-updating-propertychanged"
foutcode: "UI-Freeze / Geen compileerfout: UI update niet bij wijziging van property"
titel: "Vergeten van OnPropertyChanged of ObservableProperty"
vak: "SO2"
semester: "SEM2"
gerelateerde_begrippen: ["inotifypropertychanged", "observableproperty", "data-binding"]
tags: ["MVVM", "Data Binding", "Examenvalkuil"]
---

# UI-Freeze / Geen compileerfout: UI update niet bij wijziging van property

### Waarom gebeurt dit?
Een standaard C# auto-property (`public string Naam { get; set; }`) stuurt geen notificatie naar de UI wanneer de waarde in het ViewModel verandert. Zonder implementatie van `INotifyPropertyChanged` of het `[ObservableProperty]` attribuut van de CommunityToolkit merkt de data-binding engine de wijziging niet op en blijft het scherm de oude data tonen.

### Hoe los je het meteen op?
Erf over van `ObservableObject` en markeer het private backing field met `[ObservableProperty]`, of roep handmatig `OnPropertyChanged()` aan in de setter.

**❌ Fout (gewone auto-property triggert geen binding update):**
```csharp
public class KasteelViewModel
{
    public string Naam { get; set; } // Wijzigingen bereiken de XAML-UI niet
}
```

**✅ Goed (gebruik CommunityToolkit.Mvvm source generator):**
```csharp
public partial class KasteelViewModel : ObservableObject
{
    [ObservableProperty]
    private string _naam; // Genereert automatisch publieke property 'Naam' met OnPropertyChanged
}
```
