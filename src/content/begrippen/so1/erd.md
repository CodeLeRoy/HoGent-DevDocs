---
type: begrip
slug: "erd"
titel: "Entity Relationship Diagram (ERD)"
beginletter: "E"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Databanken"]
tags: ["erd", "databanken", "modelleren"]
---

# Entity Relationship Diagram (ERD)

Een ERD is een grafische modelleringstechniek die de conceptuele structuur van een relationele database weergeeft. Het diagram toont de entiteiten, hun eigenschappen en de onderlinge relaties met hun multipliciteiten.

### Over de vakken heen
Terwijl een **UML-klassendiagram** dient voor het structureren van C#-code en objectgedrag, dient een **ERD** exclusief voor het ontwerpen van de persistente gegevensstructuur in SQL-databases.

### Codevoorbeeld
```text
+----------------+          +----------------+
|     AUTEUR     | 1      * |      BOEK      |
|----------------|----------|----------------|
| # id           |          | # id           |
| * naam         |          | * titel        |
+----------------+          | FK* auteur_id  |
                            +----------------+
```
