---
type: begrip
slug: "wpf"
titel: "WPF (Windows Presentation Foundation)"
beginletter: "W"
vak: "PRG1"
semester: "SEM2"
gerelateerde_vakken: ["C#", "Desktop Development", "GUI Design"]
tags: ["wpf", "gui", "desktop", "xaml"]
---

# WPF (Windows Presentation Foundation)

*Windows Presentation Foundation (WPF) is het desktop UI-framework binnen .NET voor het ontwikkelen van grafische Windows-applicaties. Het scheidt de visuele presentatie (geschreven in declaratieve XAML) van de achterliggende applicatielogica (geschreven in C# code-behind). WPF ondersteunt geavanceerde databinding, vectorgebaseerde rendering en aanpasbare layoutpanelen.*

### Over de vakken heen
WPF vervangt de verouderde Windows Forms-technologie. De duidelijke scheiding tussen XAML en C# code-behind weerspiegelt de opdeling tussen HTML/CSS en JavaScript in **Web Development**.

### Codevoorbeeld
```csharp
// MainWindow.xaml.cs (Code-behind)
public partial class MainWindow : Window
{
    public MainWindow()
    {
        InitializeComponent();
    }

    private void BevestigButton_Click(object sender, RoutedEventArgs e)
    {
        ResultaatLabel.Content = $"Ingevoerd: {InvoerTextBox.Text}";
    }
}
```
