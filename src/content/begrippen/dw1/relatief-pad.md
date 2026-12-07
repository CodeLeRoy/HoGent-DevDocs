---
type: begrip
slug: "relatief-pad"
titel: "Relatief pad"
beginletter: "R"
vak: "DW1"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis", "Web Development"]
tags: ["bestandsbeheer", "paden", "windows", "linux"]
---

# Relatief pad

*Een relatief pad beschrijft de locatie van een bestand of map ten opzichte van de huidige werkmap (current working directory). Het maakt gebruik van aanduidingen zoals `.` (huidige map) en `..` (bovenliggende map).*

### Over de vakken heen
In **Web Development** is het gebruik van relatieve paden verplicht bij links en afbeeldingen (zoals `<img src="../assets/logo.png">`), omdat de site anders breekt zodra deze wordt verplaatst naar een webserver met een andere directorystructuur.

### Codevoorbeeld
```bash
# Navigeer één niveau omhoog en open een configuratiebestand
cat ../config.json
```
