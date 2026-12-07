---
type: begrip
slug: "observablecollection"
titel: "ObservableCollection"
beginletter: "O"
vak: "PRG1"
semester: "SEM2"
gerelateerde_vakken: ["WPF", "C#", "SO2"]
tags: ["wpf", "maui", "mvvm", "databinding", "collections"]
---

# ObservableCollection

*Een `` `ObservableCollection<T>` `` is een dynamische gegevensverzameling in .NET (WPF en .NET MAUI) die de interface `INotifyCollectionChanged` implementeert. Zodra er items aan de verzameling worden toegevoegd, gewijzigd of verwijderd, stuurt de collectie automatisch een notificatie naar de gebruikersinterface. Hierdoor worden gekoppelde UI-controls zoals een `ListBox`, `DataGrid`, `CollectionView` of `ListView` ogenblikkelijk geüpdatet zonder handmatige verversing.*

### Over de vakken heen
* **WPF (PRG1) & .NET MAUI (SO2):** In een standaard C# `` `List<T>` `` reageert de UI niet op toevoegingen via `.Add()`. `` `ObservableCollection<T>` `` is de standaardlijst voor alle data-gebonden UI-tabellen en lijsten in MVVM.
* **Web Development (WEB3):** In webontwikkeling vervullen reactieve state-mechanismen in frameworks zoals React, Vue en Angular dezelfde functie.

### Codevoorbeeld
```csharp
// WPF (PRG1): ItemsSource koppelen aan de ObservableCollection
ObservableCollection<string> studenten = new ObservableCollection<string>();
lbStudenten.ItemsSource = studenten;
studenten.Add("Maaike"); // De ListBox wordt onmiddellijk bijgewerkt

// .NET MAUI MVVM (SO2): Property in een ViewModel
public ObservableCollection<Kasteel> Kastelen { get; } = new();

public void VoegToe(Kasteel nieuwKasteel)
{
    Kastelen.Add(nieuwKasteel); // CollectionView ververst onmiddellijk zonder extra code
}
```
