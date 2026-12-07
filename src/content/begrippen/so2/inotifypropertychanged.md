---
type: begrip
slug: "inotifypropertychanged"
titel: "INotifyPropertyChanged"
beginletter: "I"
vak: "SO2"
semester: "SEM2"
gerelateerde_vakken: ["PRG1"]
tags: ["MAUI", "MVVM", "Events"]
---

# INotifyPropertyChanged

Een .NET-interface waarmee een object aan de data-binding-engine kan melden dat de waarde van een property gewijzigd is. Wanneer het event `PropertyChanged` wordt afgevuurd, weet de UI welke visuele control ververst moet worden.

### Over de vakken heen
In JavaScript-frameworks zoals Vue of MobX wordt dit automatisch afgehandeld via "reactivity" of proxies. In C# vereist dit traditioneel handmatige event-triggers of broncodegeneratie via `ObservableObject`.

### Codevoorbeeld
```csharp
public class KasteelViewModel : INotifyPropertyChanged
{
    private string _naam;
    public event PropertyChangedEventHandler PropertyChanged;

    public string Naam
    {
        get => _naam;
        set
        {
            if (_naam != value)
            {
                _naam = value;
                PropertyChanged?.Invoke(this, new PropertyChangedEventArgs(nameof(Naam)));
            }
        }
    }
}
```
