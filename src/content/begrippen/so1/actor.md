---
type: begrip
slug: "actor"
titel: "Actor"
beginletter: "A"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Softwareontwerp 2", "Projectwerk 1"]
tags: ["analyse", "use-case", "uml"]
---

# Actor

Een actor stelt een rol voor die een externe entiteit speelt ten opzichte van het softwaresysteem. Dit kan een menselijke gebruiker zijn (zoals een lid of een receptionist), maar ook een extern computersysteem dat gegevens uitwisselt. In een UML use case diagram wordt een actor getekend als een stokmannetje buiten de systeemgrens.

### Over de vakken heen
Binnen **Softwareontwerp 2** en **Webontwikkeling** bepaalt de actor vaak welke autorisatie- en authenticatieregels (rollen zoals Admin, Medewerker of Bezoeker) moeten worden geïmplementeerd in API-endpoints en database-tabellen.

### Codevoorbeeld
```text
[ Actor: Lid ] --------> ( UC2: Reservatie maken )
[ Actor: Extern Ledensysteem ] <--- ( UC7: Inloggen )
```
