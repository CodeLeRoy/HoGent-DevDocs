---
type: begrip
slug: "omgevingsvariabele"
titel: "Omgevingsvariabele"
beginletter: "O"
vak: "DW1"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis", "DevOps", "Web Development"]
tags: ["windows", "cmd", "configuratie", "paden"]
---

# Omgevingsvariabele

*Een omgevingsvariabele (environment variable) is een dynamische sleutel-waardepaar binnen het besturingssysteem waarin systeembrede of gebruikerspecifieke instellingen en bestandslocaties worden opgeslagen. Bekende Windows-voorbeelden zijn `%appdata%`, `%programdata%` en de cruciale variabele `PATH`.*

### Over de vakken heen
In **Web Development** en **DevOps** worden omgevingsvariabelen (via `.env`-bestanden) intensief gebruikt om gevoelige runtime-parameters, zoals API-sleutels, database-connectiestrings en poortnummers, gescheiden te houden van de publieke broncode in Git.

### Codevoorbeeld
```cmd
:: Toon de waarde van de AppData-omgevingsvariabele in CMD
echo %appdata%
```
