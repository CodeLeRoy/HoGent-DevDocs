---
type: error
slug: "so2-ui-not-updating-list"
foutcode: "UI-Bug: Toegevoegde of verwijderde items verschijnen niet in CollectionView"
titel: "Gebruik van List<T> in plaats van ObservableCollection<T>"
vak: "SO2"
semester: "SEM2"
gerelateerde_begrippen: ["observablecollection", "model-view-viewmodel", "data-binding"]
tags: ["MAUI", "MVVM", "Collecties", "Examenvalkuil"]
---

# UI-Bug: Toegevoegde of verwijderde items verschijnen niet in CollectionView

### Waarom gebeurt dit?
Een `` `List<T>` `` implementeert de interface `INotifyCollectionChanged` niet. Wanneer je elementen toevoegt via `.Add()` of verwijdert via `.Remove()`, krijgt de `CollectionView` of `ListView` in de XAML-laag geen signaal dat de lijststructuur gewijzigd is.

### Hoe los je het meteen op?
Vervang de property van het type `` `List<T>` `` door `` `ObservableCollection<T>` ``.

**❌ Fout (List meldt collectiewijzigingen niet aan XAML):**
```csharp
public partial class KasteelViewModel : ObservableObject
{
    public List<Kasteel> Kastelen { get; set; } = new();

    public void VoegKasteelToe(Kasteel k)
    {
        Kastelen.Add(k); // Geen UI update!
    }
}
```

**✅ Goed (ObservableCollection stuurt automatische collectie-notificaties):**
```csharp
public partial class KasteelViewModel : ObservableObject
{
    public ObservableCollection<Kasteel> Kastelen { get; } = new();

    public void VoegKasteelToe(Kasteel k)
    {
        Kastelen.Add(k); // UI ververst direct automatisch
    }
}
```
