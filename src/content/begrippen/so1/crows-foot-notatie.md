---
type: begrip
slug: "crows-foot-notatie"
titel: "Crow's Foot-notatie"
beginletter: "C"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Databanken"]
tags: ["erd", "notaties", "databanken"]
---

# Crow's Foot-notatie

De Crow's Foot-notatie (kraaienpoot) is de meest gebruikte visuele standaard in relationele databanktools om relaties en multipliciteiten te tekenen. Een vorkvormige splitsing (kraaienpoot) stelt "veel" voor, twee streepjes betekenen "exact één" en een cirkel gecombineerd met een kraaienpoot betekent "nul of meer".

### Over de vakken heen
In het vak **Databanken** genereer je toolschema's (zoals in DBeaver, MySQL Workbench of DrawSQL) die standaard Crow's Foot gebruiken om tabellen aan elkaar te koppelen.

### Codevoorbeeld
```text
[Gebruiker] ||---------o< [Post]
// Eén gebruiker (|| = 1.1) heeft nul of meerdere (o< = 0..*) posts
```
