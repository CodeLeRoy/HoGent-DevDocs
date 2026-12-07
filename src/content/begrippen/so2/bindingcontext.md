---
type: begrip
slug: "bindingcontext"
titel: "BindingContext"
beginletter: "B"
vak: "SO2"
semester: "SEM2"
gerelateerde_vakken: ["C#", "HTML/JS/TS"]
tags: ["MAUI", "MVVM", "Data Binding"]
---

# BindingContext

De eigenschap binnen .NET MAUI die de databron definieert waartegen alle databindingen van een view (of subviews) worden geëvalueerd. Meestal wordt de `BindingContext` van een pagina in de code-behind of via Dependency Injection ingesteld op een instantie van een bijbehorend ViewModel.

### Over de vakken heen
In frontend frameworks zoals **Vue**, **React** of **Angular** is dit vergelijkbaar met de context of de state-props die aan een template/component worden gevoed. In **WPF (PRG1)** heet deze eigenschap `DataContext`.

### Codevoorbeeld
```csharp
public partial class MainView : ContentPage
{
    public MainView(MainViewModel vm)
    {
        InitializeComponent();
        BindingContext = vm; // Knoopt de XAML-UI aan het ViewModel
    }
}
```
