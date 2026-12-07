---
type: begrip
slug: "normalisatie"
titel: "Normalisatie"
beginletter: "N"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Databanken"]
tags: ["erd", "normalisatie", "databanken"]
---

# Normalisatie

Normalisatie (bedacht door Edgar F. Codd) is het stapsgewijze wiskundige ontwerpproces om tabellen in een relationele database zo in te richten dat overtollige dataopslag (redundantie) geminimaliseerd wordt. Het behoedt de databank voor insert-, update- en delete-anomalieën en spaart dure opslagruimte uit.

### Over de vakken heen
In **Databanken** leer je een ongeordende Excel-sheet of platte JSON-feed ontleden via de 1e, 2e en 3e normaalvorm om te komen tot een robuust relationeel schema.

### Codevoorbeeld
```text
Platte data (Niet-genormaliseerd) 
   ──[1NF: splits naar atomaire velden]──> 
   ──[2NF: elimineer partiële afhankelijkheid van samengestelde PK]──> 
   ──[3NF: elimineer transitieve afhankelijkheid]──> Genormaliseerd Schema
```
