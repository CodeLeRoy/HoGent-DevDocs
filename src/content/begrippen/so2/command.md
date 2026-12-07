---
type: begrip
slug: "command"
titel: "Command (ICommand / RelayCommand)"
beginletter: "C"
vak: "SO2"
semester: "SEM2"
gerelateerde_vakken: ["C#", "HTML/JS/TS"]
tags: ["MAUI", "MVVM", "ICommand"]
---

# Command (ICommand / RelayCommand)

Een objectgeoriënteerde interface en implementatie die toelaat om acties (zoals knopklikken) vanuit de View rechtstreeks te binden aan methoden in het ViewModel. Dit vervangt klassieke event handlers in de code-behind en ondersteunt ingebouwde controle of een actie mag worden uitgevoerd (`CanExecute`).

### Over de vakken heen
In traditioneel **C#** WinForms of eerdere UI-frameworks gebruikte je `Button_Click` events. Binnen MVVM ontkoppelt een command de visuele knop van de uitvoerende logica. In **CommunityToolkit.Mvvm** genereert het attribuut `[RelayCommand]` automatisch deze infrastructuur.

### Codevoorbeeld
```csharp
// In ViewModel met CommunityToolkit.Mvvm
[RelayCommand]
private async Task Bewaar()
{
    await _repository.SaveAsync(HuidigItem);
}
```
```html
<!-- In XAML -->
<Button Text="Opslaan" Command="{Binding BewaarCommand}" />
```
