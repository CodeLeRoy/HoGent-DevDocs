---
type: begrip
slug: "transient-vs-singleton"
titel: "Transient vs. Singleton Lifecycle"
beginletter: "T"
vak: "SO2"
semester: "SEM2"
gerelateerde_vakken: ["C#", "Architectuur"]
tags: ["IoC", "DI", "Levenscyclus"]
---

# Transient vs. Singleton Lifecycle

Twee veelgebruikte levenscycli (lifetimes) voor services in een Dependency Injection container. Bij `Transient` wordt er telkens wanneer de service opgevraagd wordt een gloednieuwe instantie gecreëerd, terwijl bij `Singleton` één unieke instantie eenmalig wordt aangemaakt en gedurende de hele levensduur van de applicatie wordt hergebruikt.

### Over de vakken heen
In webapplicaties (**ASP.NET Core**) bestaat daarnaast ook nog `Scoped` (één instantie per HTTP-request). In desktop/mobiele apps zoals MAUI gebruik je meestal `Singleton` voor databronnen/repositories en `Transient` voor schermen en ViewModels.

### Codevoorbeeld
```csharp
// Slechts één gedeelde databaseconnectie overal:
builder.Services.AddSingleton<IKasteelRepository, SqliteKasteelRepository>();

// Telkens een nieuw ViewModel bij openen van de pagina:
builder.Services.AddTransient<DetailViewModel>();
```
