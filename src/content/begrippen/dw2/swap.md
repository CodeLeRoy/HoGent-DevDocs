---
type: begrip
slug: "swap"
titel: "SWAP"
beginletter: "S"
vak: "DW2"
semester: "SEM2"
gerelateerde_vakken: ["Besturingssystemen", "Cloud"]
tags: ["linux", "geheugen", "performance", "azure"]
---

# SWAP

*Een gereserveerde ruimte op de harde schijf of SSD die het Linux-besturingssysteem gebruikt als virtueel geheugen wanneer het fysieke RAM vol raakt. Inactieve geheugenpagina's worden tijdelijk naar schijf geschreven ("uitswappen") om fysiek werkgeheugen vrij te maken voor actieve processen. Schijftoegang is aanzienlijk trager dan RAM, maar swap voorkomt dat het systeem crasht door Out-Of-Memory (OOM) fouten.*

### Over de vakken heen
Onmisbaar bij goedkope cloud-VM's (zoals Azure B1ls met slechts 512 MB RAM) om zware taken zoals `apt upgrade` of het compileren van code te laten slagen zonder vastlopers.

### Codevoorbeeld
```bash
# Controleren van actueel RAM- en SWAP-geheugengebruik
free -h
# Toont: Mem (RAM) en Swap (gebruikt en vrij)
```
