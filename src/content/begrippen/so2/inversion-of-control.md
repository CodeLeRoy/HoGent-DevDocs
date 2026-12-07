---
type: begrip
slug: "inversion-of-control"
titel: "Inversion of Control (IoC)"
beginletter: "I"
vak: "SO2"
semester: "SEM2"
gerelateerde_vakken: ["C#", "Architectuur"]
tags: ["Architectuur", "DI", "Patterns"]
---

# Inversion of Control (IoC)

Een architectuurprincipe waarbij de controle over de programmastroom en het objectbeheer wordt omgekeerd: niet de applicatiecode roept het framework aan, maar een extern framework (de IoC-container) beheert de creatie en injectie van objecten.

### Over de vakken heen
Het "Hollywood Principle": *Don't call us, we'll call you*. Wordt in C# gerealiseerd via DI-containers (`IServiceProvider`) en in Java via Spring Context.

### Codevoorbeeld
```csharp
// Het framework roept zelf de constructor aan en injecteert afhankelijkheden
var app = MauiProgram.CreateMauiApp();
var page = app.Services.GetRequiredService<DetailView>();
```
