---
type: error
slug: "so2-relaycommand-partial-class"
foutcode: "MVVMTK0033: Cannot use [RelayCommand] or [ObservableProperty] in a non-partial class"
titel: "ViewModel klasse is niet gemarkeerd als partial"
vak: "SO2"
semester: "SEM2"
gerelateerde_begrippen: ["command", "observableproperty", "model-view-viewmodel"]
tags: ["CommunityToolkit.Mvvm", "Compiler Error", "Source Generator"]
---

# MVVMTK0033: Cannot use [RelayCommand] or [ObservableProperty] in a non-partial class

### Waarom gebeurt dit?
De code generators van de `CommunityToolkit.Mvvm` genereren C#-broncode in een apart gegenereerd bestand dat samengevoegd moet worden met jouw klasse. Als jouw klasse niet als `partial` gedeclareerd is, kan de compiler de gegenereerde methoden en properties (zoals `NaamCommand` of `Naam`) niet toevoegen.

### Hoe los je het meteen op?
Voeg het keyword `partial` toe aan de klassedeclaratie van het ViewModel.

**❌ Fout (klasse mist partial keyword):**
```csharp
public class DetailViewModel : ObservableObject
{
    [ObservableProperty]
    private string _titel; // Compileerfout: klasse moet partial zijn!
}
```

**✅ Goed (partial klasse):**
```csharp
public partial class DetailViewModel : ObservableObject
{
    [ObservableProperty]
    private string _titel;

    [RelayCommand]
    private void Bewaar() { }
}
```
