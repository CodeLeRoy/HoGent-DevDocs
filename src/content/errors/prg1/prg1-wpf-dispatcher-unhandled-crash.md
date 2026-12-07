---
type: error
slug: "prg1-wpf-dispatcher-unhandled-crash"
foutcode: "System.NullReferenceException: Object reference not set to an instance of an object (WPF Application Crash)"
titel: "Niet-afgevangen exception in WPF-event crasht de applicatie"
vak: "PRG1"
semester: "SEM2"
gerelateerde_begrippen: ["wpf", "observablecollection"]
tags: ["wpf", "exceptions", "dispatcher", "ui"]
---

# System.NullReferenceException: Applicatie crasht bij WPF-event

### Waarom gebeurt dit?
WPF draait zijn gebruikersinterface op een centrale Dispatcher UI-thread. Als er in een UI-event handler (bijvoorbeeld een klik op een knop) een onbehandelde runtime-exception optreedt, kan de UI-thread niet verder draaien en sluit Windows de applicatie direct en geforceerd af zonder duidelijke foutmelding aan de eindgebruiker.

### Hoe los je het meteen op?
1. Vang verwachte fouten lokaal op met een `try-catch`-blok en toon de foutboodschap via een `MessageBox`.
2. Vang globale, onverwachte UI-fouten centraal op door in `App.xaml` het event `DispatcherUnhandledException` te registreren en `e.Handled = true;` te zetten.

```html
<!-- In App.xaml -->
<Application x:Class="WpfApp.App"
             xmlns="http://schemas.microsoft.com/winfx/2006/xaml/presentation"
             xmlns:x="http://schemas.microsoft.com/winfx/2006/xaml"
             DispatcherUnhandledException="Application_DispatcherUnhandledException"
             StartupUri="MainWindow.xaml">
</Application>
```
```csharp
// In App.xaml.cs
private void Application_DispatcherUnhandledException(object sender, DispatcherUnhandledExceptionEventArgs e)
{
    MessageBox.Show($"Er is een fout opgetreden: {e.Exception.Message}", "Fout", MessageBoxButton.OK, MessageBoxImage.Error);
    e.Handled = true; // ✅ Voorkomt dat het programma crasht!
}
```
