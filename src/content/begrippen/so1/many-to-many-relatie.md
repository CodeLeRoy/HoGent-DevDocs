---
type: begrip
slug: "many-to-many-relatie"
titel: "Many-to-Many Relatie (M:M)"
beginletter: "M"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Databanken"]
tags: ["erd", "databanken", "relaties"]
---

# Many-to-Many Relatie

Een many-to-many-relatie ontstaat wanneer meerdere instanties van entiteit A gekoppeld kunnen zijn aan meerdere instanties van entiteit B. In een relationele databank kan een M:M-relatie **nooit rechtstreeks** fysiek worden geïmplementeerd omdat dit de atomiciteit schendt en variabele foreign keys zou vereisen. Er moet verplicht een tussentabel worden geïntroduceerd.

### Over de vakken heen
In **SQL** los je dit op door een koppeltabel (junction table) te bouwen met twee foreign keys die gezamenlijk verwijzen naar de respectieve hoofdtabellen.

### Codevoorbeeld
```sql
-- Fout in ERD: Taak * ----- * Werknemer
-- Correcte implementatie met tussentabel:
CREATE TABLE TaakVerdeling (
    taak_id INT REFERENCES Taak(id),
    werknemer_id INT REFERENCES Werknemer(id),
    PRIMARY KEY (taak_id, werknemer_id)
);
```
