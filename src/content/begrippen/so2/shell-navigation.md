---
type: begrip
slug: "shell-navigation"
titel: "Shell Navigation (.NET MAUI)"
beginletter: "S"
vak: "SO2"
semester: "SEM2"
gerelateerde_vakken: ["C#", "HTML/JS/TS"]
tags: ["MAUI", "Navigatie", "Routing"]
---

# Shell Navigation (.NET MAUI)

Het URI-gebaseerde navigatiesysteem binnen .NET MAUI waarmee tussen verschillende schermen geschakeld kan worden via gestructureerde routes (zoals `//hoofdpagina/details`). Het ondersteunt het meegeven van complexe parameters of objecten tijdens de transitie.

### Over de vakken heen
Vergelijkbaar met de URL-routering in single-page applications via de **React Router** of **Vue Router**, of HTTP-routes in webbackends.

### Codevoorbeeld
```csharp
// Navigeren met query parameters
await Shell.Current.GoToAsync(nameof(DetailView), new Dictionary<string, object>
{
    ["GeselecteerdKasteel"] = kasteel
});
```
