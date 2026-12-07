---
type: begrip
slug: "data-binding"
titel: "Data Binding (WPF & .NET MAUI)"
beginletter: "D"
vak: "PRG1"
semester: "SEM2"
gerelateerde_vakken: ["WPF", "Web Development (Frontend)", "SO2", "C#", "HTML/JS/TS"]
tags: ["wpf", "maui", "xaml", "databinding", "datacontext", "mvvm"]
---

# Data Binding (WPF & .NET MAUI)

*Data binding is het mechanisme in WPF en .NET MAUI waarmee de visuele eigenschappen van UI-elementen in XAML direct worden gekoppeld en gesynchroniseerd met de data-eigenschappen van achterliggende C#-objecten (zoals een ViewModel). Hierdoor worden wijzigingen in de code automatisch zichtbaar op het scherm (en omgekeerd bij `Mode=TwoWay`) zonder dat je handmatig UI-controls hoeft uit te lezen of in te stellen in de code-behind. Het vormt de basis voor een zuivere scheiding tussen presentatielaag en data binnen MVVM.*

### Over de vakken heen
* **WPF (PRG1):** Evalueert bindings tegen de `DataContext` van het venster of control.
* **.NET MAUI & MVVM (SO2):** Evalueert bindings tegen de `BindingContext` (meestal een `ViewModel` met `INotifyPropertyChanged` / `[ObservableProperty]`), waardoor handmatige toewijzingen zoals `label.Text = model.Naam` overbodig worden.
* **Web Development (WEB2 / WEB3):** Werkt conceptueel identiek aan reactieve bindings in frontend-frameworks zoals **Angular**, **React**, **Svelte** of **Vue.js** (`v-model`), waarbij de DOM automatisch meeschakelt met veranderingen in de state.

### Codevoorbeeld
```html
<!-- WPF (PRG1): Bindt de tekst direct aan de property Name van het object in DataContext -->
<TextBlock Text="{Binding Name}" FontSize="16" FontWeight="Bold" />

<!-- .NET MAUI (SO2): TwoWay binding met Entry en Label in het ViewModel -->
<Entry Text="{Binding KasteelNaam, Mode=TwoWay}" />
<Label Text="{Binding KasteelNaam}" TextColor="Blue" />
```
