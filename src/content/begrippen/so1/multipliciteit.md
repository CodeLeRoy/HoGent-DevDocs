---
type: begrip
slug: "multipliciteit"
titel: "Multipliciteit (Kardinaliteit)"
beginletter: "M"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Databanken", "Softwareontwerp 2"]
tags: ["erd", "uml", "relaties"]
---

# Multipliciteit

Multipliciteit specificeert hoeveel instanties van de ene klasse of entiteit verbonden mogen of moeten zijn met exact één instantie van de andere klasse. Bij UML-klassendiagrammen is het noteren van zowel het minimum als het maximum **steeds verplicht** (bijvoorbeeld `0..1`, `1..1`, `0..*` of `1..*`), terwijl in ERD's het minimum soms weggelaten mag worden.

### Over de vakken heen
In **SQL** bepaalt het minimum of een kolom `NULL` (bij minimum 0) of `NOT NULL` (bij minimum 1) moet zijn; het maximum (1 of `*`) bepaalt of de relatie 1:1, 1:M of M:M is.

### Codevoorbeeld
```text
// UML Notatie:
Auto [0..*] ------------ Merk 
// Een merk hoort bij 0 of meer auto's; een auto heeft exact 1 merk
```
