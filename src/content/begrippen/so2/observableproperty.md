---
type: begrip
slug: "observableproperty"
titel: "ObservableProperty"
beginletter: "O"
vak: "SO2"
semester: "SEM2"
gerelateerde_vakken: ["PRG1"]
tags: ["MAUI", "CommunityToolkit.Mvvm", "Source Generator"]
---

# ObservableProperty

Een C#-attribuut uit het NuGet-pakket `CommunityToolkit.Mvvm` dat geplaatst wordt boven een privaat veld in een ViewModel. De source generator genereert tijdens het compileren automatisch een publieke property met de bijbehorende `OnPropertyChanged`-aanroepen, wat tientallen regels boilerplate-code bespaart.

### Over de vakken heen
Vergelijkbaar met **Lombok** annotaties in Java (`@Getter/@Setter`) of macros in TypeScript. Het vermindert handmatig schrijfwerk aanzienlijk.

### Codevoorbeeld
```csharp
public partial class KasteelViewModel : ObservableObject
{
    [ObservableProperty]
    private string _naam; // Genereert automatisch de property public string Naam { get; set; }
}
```
