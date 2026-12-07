---
type: begrip
slug: "barker-notatie"
titel: "Barker-notatie"
beginletter: "B"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Databanken"]
tags: ["erd", "notaties", "databanken"]
---

# Barker-notatie

De Barker-notatie is een klassieke diagramconventie voor Entity-Relationship Diagrams (onder meer gebruikt binnen Oracle). Kenmerkend is dat de "verplichtheid" (volle lijn voor minimum 1, stippellijn voor minimum 0) aan de eigen entiteitskant staat, terwijl de kardinaliteit (kraaienpoot voor meervoud) aan de overliggende entiteitskant staat.

### Over de vakken heen
In het vak **Databanken** leer je diagrammen interpreteren in verschillende standaarden; Barker helpt je om direct in één lijn te zien of een relatie aan weerszijden optioneel of verplicht is.

### Codevoorbeeld
```text
PERSON ---------< CAR 
(Vaste lijn aan Person = Person is verplicht; kraaienpoot bij Car = meervoud)
"Each PERSON may own one or more CARs."
```
