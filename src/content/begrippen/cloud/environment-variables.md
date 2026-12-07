---
type: begrip
slug: "environment-variables"
titel: "Environment Variables (Omgevingsvariabelen)"
beginletter: "E"
vak: "CLOUD"
semester: "SEM3"
gerelateerde_vakken: ["C#", "Systeembeheer"]
tags: ["configuratie", "azure", "deployment", "beveiliging"]
---

# Environment Variables (Omgevingsvariabelen)

*Variabelen op besturingssysteemniveau die configuratiewaarden buiten de broncode houden. Hierdoor kan dezelfde gecompileerde code functioneren in Development, Staging en Production door simpelweg de omgevingsinstellingen aan te passen.*

### Over de vakken heen
In **C#** leest `appsettings.json` lokale instellingen uit. In **Cloud** overschrijven variabelen in de Azure App Service Configuration of containeromgeving deze JSON-waarden zonder dat je opnieuw hoeft te compileren.

### Codevoorbeeld
```csharp
// Uitlezen via de standaard IConfiguration interface van ASP.NET Core
var connectionString = builder.Configuration["DbConnectionString"] 
    ?? Environment.GetEnvironmentVariable("CUSTOMCONNSTR_DbConnectionString");
```
