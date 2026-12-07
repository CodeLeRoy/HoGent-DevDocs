---
type: error
slug: "prg1-copy-to-output-missing"
foutcode: "System.IO.FileNotFoundException: Could not find file '.../bin/Debug/.../appsettings.json'"
titel: "appsettings.json ontbreekt in de uitvoermap (bin/Debug)"
vak: "PRG1"
semester: "SEM2"
gerelateerde_begrippen: ["configurationbuilder", "ado-net"]
tags: ["configuratie", "appsettings", "build-action", "exceptions"]
---

# System.IO.FileNotFoundException: Could not find file 'appsettings.json'

### Waarom gebeurt dit?
Wanneer `ConfigurationBuilder` tijdens runtime een configuratiebestand zoals `appsettings.json` probeert in te laden vanuit `AppDomain.CurrentDomain.BaseDirectory`, zoekt de applicatie in de gecompileerde uitvoermap (`bin/Debug/netX.X/`). Wanneer een JSON-bestand aan een project wordt toegevoegd, staat de bestandseigenschap **Copy to Output Directory** in Visual Studio standaard op `Do not copy`. Daardoor ontbreekt het bestand bij het starten van de applicatie en crasht de `ConfigurationBuilder.Build()`-aanroep.

### Hoe los je het meteen op?
1. Klik met de rechtermuisknop op `appsettings.json` in de **Solution Explorer** en kies **Properties** (of druk op F4).
2. Wijzig de instelling **Copy to Output Directory** van `Do not copy` naar **Copy always** of **Copy if newer**.
3. (Optioneel) Stel in code in dat het bestand optioneel mag zijn, zodat een ontbrekend bestand niet meteen tot een applicatiecrash leidt.

```csharp
// ❌ FOUT: Bestand staat op "Do not copy" -> FileNotFoundException
IConfiguration config = new ConfigurationBuilder()
    .SetBasePath(AppDomain.CurrentDomain.BaseDirectory)
    .AddJsonFile("appsettings.json", optional: false)
    .Build();

// ✅ GOED: 
// 1. Zorg via Properties of in het .csproj-bestand voor:
//    <CopyToOutputDirectory>Always</CopyToOutputDirectory>
// 2. Definieer AddJsonFile met optional: true en reloadOnChange: true:
IConfiguration config = new ConfigurationBuilder()
    .SetBasePath(AppDomain.CurrentDomain.BaseDirectory)
    .AddJsonFile("appsettings.json", optional: true, reloadOnChange: true)
    .Build();
```
