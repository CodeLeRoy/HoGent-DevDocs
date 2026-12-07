---
type: error
slug: "so2-di-service-not-registered"
foutcode: "System.InvalidOperationException: Unable to resolve service for type '...' while attempting to activate '...'"
titel: "Niet-geregistreerde dependency in MauiProgram.cs"
vak: "SO2"
semester: "SEM2"
gerelateerde_begrippen: ["dependency-injection", "inversion-of-control", "transient-vs-singleton"]
tags: ["DI", "IoC", "MAUI", "Runtime Error"]
---

# System.InvalidOperationException: Unable to resolve service for type '...' while attempting to activate '...'

### Waarom gebeurt dit?
Wanneer een pagina of ViewModel een interface of repository verwacht via constructor injection, probeert de .NET MAUI runtime (`IServiceProvider`) die klasse automatisch te bouwen. Als je vergeten bent de concrete klasse of interface te registreren in `MauiProgram.cs` via `builder.Services.AddTransient` of `AddSingleton`, crasht de applicatie bij het navigeren naar die pagina.

### Hoe los je het meteen op?
Controleer `MauiProgram.cs` en registreer zowel de interface/service als de View en het bijbehorende ViewModel.

**❌ Fout (repository ontbreekt in de service collection):**
```csharp
// MauiProgram.cs
builder.Services.AddTransient<KasteelView>();
builder.Services.AddTransient<KasteelViewModel>(); // KasteelViewModel vereist IKasteelRepository, maar die is niet geregistreerd!
```

**✅ Goed (alle lagen registreren):**
```csharp
// MauiProgram.cs
builder.Services.AddSingleton<IKasteelRepository, SqliteKasteelRepository>();
builder.Services.AddTransient<KasteelViewModel>();
builder.Services.AddTransient<KasteelView>();
```
