---
type: begrip
slug: "xaml"
titel: "XAML (Extensible Application Markup Language)"
beginletter: "X"
vak: "PRG1"
semester: "SEM2"
gerelateerde_vakken: ["WPF", "Web & Markup Technologies", "SO2", "HTML/JS/TS", "XML"]
tags: ["xaml", "wpf", "maui", "ui", "declaratief"]
---

# XAML (Extensible Application Markup Language)

*XAML is een op XML gebaseerde declaratieve opmaaktaal ontwikkeld door Microsoft voor het visueel ontwerpen van gebruikersinterfaces in WPF (**PRG1**) en .NET MAUI (**SO2**). In plaats van UI-componenten programmatisch te instantiëren in C#, definieer je vensters, pagina's (`ContentPage`), knoppen, grids en stijlen in een hiërarchische structuur. Het scheidt de visuele presentatie strikt van de programmacode in C#, wat de implementatie van het MVVM-patroon vereenvoudigt.*

### Over de vakken heen
* **WPF (PRG1) & .NET MAUI (SO2):** XAML beschrijft de hiërarchische opbouw van controls (`Window`/`ContentPage`, `StackPanel`/`VerticalStackLayout`, `Grid`, `Button`) en verbindt die via `{Binding}` met de `DataContext` (WPF) of `BindingContext` (MAUI).
* **Web Development (WEB1 / WEB2):** XAML verhoudt zich tot C# zoals **HTML** zich verhoudt tot JavaScript/TypeScript.

### Codevoorbeeld
```html
<!-- WPF Window (PRG1) -->
<Window x:Class="MijnApp.MainWindow"
        xmlns="http://schemas.microsoft.com/winfx/2006/xaml/presentation"
        xmlns:x="http://schemas.microsoft.com/winfx/2006/xaml"
        Title="Studentenportaal" Height="250" Width="400">
    <StackPanel Margin="15">
        <TextBox x:Name="InvoerTextBox" Margin="0,0,0,10" />
        <Button Content="Opslaan" Click="OpslaanButton_Click" />
    </StackPanel>
</Window>

<!-- .NET MAUI ContentPage (SO2) -->
<ContentPage xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
             xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"
             x:Class="KasteelApp.MainPage">
    <VerticalStackLayout Spacing="15" Padding="20">
        <Label Text="Welkom in het Kasteel!" FontSize="20" HorizontalOptions="Center" />
        <Button Text="Klik hier" Clicked="OnButtonClicked" />
    </VerticalStackLayout>
</ContentPage>
```
