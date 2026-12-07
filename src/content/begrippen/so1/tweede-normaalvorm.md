---
type: begrip
slug: "tweede-normaalvorm"
titel: "Tweede Normaalvorm (2NF)"
beginletter: "T"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Databanken"]
tags: ["erd", "normalisatie", "databanken"]
---

# Tweede Normaalvorm (2NF)

Een database bevindt zich in de Tweede Normaalvorm (2NF) indien de tabel reeds aan 1NF voldoet én elk niet-sleutelattribuut volledig functioneel afhankelijk is van de gehele primaire sleutel. Dit betekent dat partiële afhankelijkheid van een deel van een samengestelde Primary Key niet is toegestaan en moet worden afgesplitst naar een nieuwe tabel.

### Over de vakken heen
Wanneer een tabel een enkelvoudige primaire sleutel heeft (zoals een auto-increment `id`), staat een tabel die in 1NF staat automatisch al in 2NF.

### Codevoorbeeld
```text
NIET 2NF: [Klaslokaal: Nummer (#), CampusID (#), TypeLokaal, CampusAdres]
-> FOUT: CampusAdres hangt enkel af van CampusID, niet van het Klaslokaal-Nummer!

WEL 2NF: 
Tabel Campus (CampusID (#), CampusAdres)
Tabel Klaslokaal (Nummer (#), CampusID (FK, #), TypeLokaal)
```
