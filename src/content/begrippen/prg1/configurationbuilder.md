---
type: begrip
slug: "configurationbuilder"
titel: "ConfigurationBuilder"
beginletter: "C"
vak: "PRG1"
semester: "SEM2"
gerelateerde_vakken: ["C#", "Cloud & DevOps"]
tags: ["configuratie", "json", "appsettings"]
---

# ConfigurationBuilder

*De `ConfigurationBuilder` is een klasse uit de bibliotheek `Microsoft.Extensions.Configuration` waarmee externe configuratiebestanden, zoals `appsettings.json`, worden ingelezen in een gestructureerd sleutel-waardemodel. Hierdoor worden omgevingsvariabelen, API-sleutels en database-connectiestrings extern beheerd in plaats van hardcoded in de C#-code. Dit vereenvoudigt deployment en omgevingswissels (development vs. productie).*

### Over de vakken heen
In **HTML/JS/TS** en **Node.js** vervullen `.env`-bestanden en `process.env` exact dezelfde rol. In versiebeheer met **Git** worden bestanden met gevoelige configuratiegegevens uitgesloten via `.gitignore`.

### Codevoorbeeld
```csharp
IConfiguration config = new ConfigurationBuilder()
    .SetBasePath(AppDomain.CurrentDomain.BaseDirectory)
    .AddJsonFile("appsettings.json", optional: false, reloadOnChange: true)
    .Build();

string connStr = config.GetConnectionString("DefaultConnection");
```
