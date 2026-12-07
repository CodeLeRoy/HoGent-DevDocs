---
type: begrip
slug: "system-sequence-diagram"
titel: "System Sequence Diagram (SSD)"
beginletter: "S"
vak: "SO2"
semester: "SEM2"
gerelateerde_vakken: ["UML/ERD", "Analysetechnieken"]
tags: ["UML", "SSD", "Analyse"]
---

# System Sequence Diagram (SSD)

Een UML-sequentiediagram dat voor één specifiek use-case-scenario visueel toont welke gebeurtenissen (systeemberichten) een externe actor naar het systeem stuurt en welke reacties terugkomen. Het beschouwt het hele systeem als een black box om eerst vast te leggen *wat* het systeem moet doen voordat de interne klassenstructuur wordt ontworpen.

### Over de vakken heen
In analyse en requirements engineering vormt het SSD de directe brug tussen use-case-beschrijvingen en de publieke methoden van de latere **DomeinController** of backend API-endpoints.

### Codevoorbeeld
```text
Actor: Speler              Systeem (Black Box)
      |                             |
      |--- StartSimulatie(10, 10) ->|
      |<-- bevestiging -------------|
      |                             |
      |--- PlaatsKasteel(2, 3) ---->|
      |<-- kasteelGeplaatst --------|
```
