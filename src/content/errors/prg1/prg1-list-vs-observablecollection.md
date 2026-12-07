---
type: error
slug: "prg1-list-vs-observablecollection"
foutcode: "UI-Bug: ListBox / ListView toont nieuw toegevoegde objecten niet na collectie.Add()"
titel: "Gebruik van List<T> in plaats van ObservableCollection<T> bij data binding"
vak: "PRG1"
semester: "SEM2"
gerelateerde_begrippen: ["data-binding", "observablecollection", "wpf"]
tags: ["wpf", "databinding", "collections", "examenvalkuil"]
---

# UI-Bug: ListBox synchroniseert niet na wijzigingen in de collectie

### Waarom gebeurt dit?
Een standaard C# `List<T>` implementeert de interface `INotifyCollectionChanged` niet. Wanneer een WPF-control (zoals een `ListBox` of `DataGrid`) via `ItemsSource` gekoppeld is aan een `List<T>`, ontvangt de gebruikersinterface geen enkel signaal wanneer er met `.Add()`, `.Remove()` of `.Clear()` items worden gewijzigd. Het scherm blijft blanco of toont uitsluitend de beginstatus.

### Hoe los je het meteen op?
Gebruik voor data-binding altijd een `ObservableCollection<T>` (uit `System.Collections.ObjectModel`). Deze verzameling verstuurt automatisch notificaties naar de WPF-controls bij iedere collectiewijziging.

```csharp
// ❌ FOUT: ListBox merkt wijzigingen aan een List niet op
private List<User> users = new List<User>();
lbUsers.ItemsSource = users;
users.Add(new User("Jos")); // Scherm blijft ongewijzigd!

// ✅ GOED: Gebruik ObservableCollection voor automatische synchronisatie
private ObservableCollection<User> users = new ObservableCollection<User>();
lbUsers.ItemsSource = users;
users.Add(new User("Jos")); // Het item verschijnt onmiddellijk in de ListBox!
```
