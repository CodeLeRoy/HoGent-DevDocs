---
type: begrip
slug: "idempotentie"
titel: "Idempotentie"
beginletter: "I"
vak: "PRG2"
semester: "SEM3"
gerelateerde_vakken: ["SQL"]
tags: ["rest", "http", "api-ontwerp"]
---

# Idempotentie

*Een eigenschap van HTTP-methodes waarbij het herhaaldelijk uitvoeren van exact hetzelfde verzoek hetzelfde effect heeft op de server als één enkele uitvoering. `GET`, `PUT` en `DELETE` zijn idempotent; `POST` is dat niet.*

### Over de vakken heen
In **SQL** is een `UPDATE` met vaste waarden (`UPDATE c SET name = 'A' WHERE id = 1`) idempotent, terwijl een `INSERT` bij herhaling meerdere rijen toevoegt en dus niet-idempotent is.

### Codevoorbeeld
```text
# Idempotent: 5 keer uitvoeren resulteert in dezelfde staat en klant is verwijderd
DELETE /api/customers/12 HTTP/1.1

# Niet-idempotent: 5 keer uitvoeren maakt 5 aparte bestellingen aan
POST /api/orders HTTP/1.1
```
