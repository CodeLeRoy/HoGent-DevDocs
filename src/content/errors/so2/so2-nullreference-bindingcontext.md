---
type: error
slug: "so2-nullreference-bindingcontext"
foutcode: "System.NullReferenceException: Object reference not set to an instance of an object."
titel: "Ontbrekende BindingContext bij XAML Data Binding"
vak: "SO2"
semester: "SEM2"
gerelateerde_begrippen: ["bindingcontext", "data-binding", "model-view-viewmodel"]
tags: ["MAUI", "MVVM", "NullReferenceException", "XAML"]
---

# System.NullReferenceException: Object reference not set to an instance of an object.

### Waarom gebeurt dit?
In .NET MAUI worden bindings in XAML geëvalueerd tegen de `BindingContext` van de pagina of control. Wanneer je vergeet het ViewModel toe te kennen aan de `BindingContext` in de code-behind of via Dependency Injection, blijft deze `null`. De UI toont geen data of crasht zodra een event handler of converter probeert eigenschappen op te vragen.

### Hoe los je het meteen op?
Zorg dat het ViewModel via de constructor van de View wordt geïnjecteerd en expliciet wordt toegekend aan `BindingContext = vm;` na `InitializeComponent()`.

**❌ Fout (code-behind vergeet BindingContext te koppelen):**
```csharp
public partial class KasteelView : ContentPage
{
    public KasteelView(KasteelViewModel vm)
    {
        InitializeComponent();
        // BindingContext ontbreekt: XAML {Binding Kastelen} blijft leeg!
    }
}
```

**✅ Goed (BindingContext correct ingesteld):**
```csharp
public partial class KasteelView : ContentPage
{
    public KasteelView(KasteelViewModel vm)
    {
        InitializeComponent();
        BindingContext = vm;
    }
}
```
