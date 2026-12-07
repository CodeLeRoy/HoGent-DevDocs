---
type: begrip
slug: "wildcard"
titel: "Wildcard"
beginletter: "W"
vak: "DW1"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis", "Databasebeheer", "DevOps"]
tags: ["cli", "cmd", "bash", "bestandsbeheer"]
---

# Wildcard

*Een wildcard is een speciaal jokerteken dat in zoekopdrachten en commandoregels gebruikt wordt om één of meerdere willekeurige karakters te vervangen. In zowel Windows CMD als Linux Bash staat het sterretje `*` voor nul of meer tekens en het vraagteken `?` voor exact één karakter.*

### Over de vakken heen
In **SQL** gebruik je wildcards bij de `LIKE`-operator, waarbij `%` staat voor willekeurige tekst (analoog aan `*`) en `_` voor één enkel teken (analoog aan `?`). In **Git** worden wildcards gebruikt in `.gitignore` om bestandsgroepen (zoals `*.log`) in één keer te negeren.

### Codevoorbeeld
```cmd
:: Zoek alle tekstbestanden waarvan de naam begint met 'verslag'
dir verslag*.txt /s
```
