---
type: begrip
slug: "entiteit"
titel: "Entiteit (Entity)"
beginletter: "E"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Databanken"]
tags: ["erd", "databanken"]
---

# Entiteit

Een entiteit stelt een zelfstandig, betekenisvol concept voor uit de werkelijkheid waarover gegevens moeten worden bijgehouden (zoals een Klant, Boek of Evenement). In een conceptueel ERD wordt een entiteit aangeduid in het enkelvoud en omgeven door een rechthoek.

### Over de vakken heen
In de overgang naar een fysiek databaseontwerp (in **SQL**) vertaalt een entiteit zich rechtstreeks naar een **databanktabel** (die conventioneel vaak in het meervoud wordt benoemd).

### Codevoorbeeld
```text
[ Conceptueel ERD: Entiteit Boek ]
        │
        ▼ (Forward engineering)
[ Fysieke Databank: Tabel boeken ]
```
