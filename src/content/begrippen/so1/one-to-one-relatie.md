---
type: begrip
slug: "one-to-one-relatie"
titel: "One-to-One Relatie (1:1)"
beginletter: "O"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Databanken"]
tags: ["erd", "databanken", "relaties"]
---

# One-to-One Relatie

Een one-to-one-relatie is een koppeling waarbij één record in tabel A correspondeert met hoogstens één record in tabel B, en omgekeerd. Dit type komt zelden voor en wordt hoofdzakelijk benut om tabellen met zeer veel optionele kolommen op te splitsen of om gevoelige persoonsdata functioneel te isoleren.

### Over de vakken heen
In **Databanken** bewaak je een 1:1-relatie in SQL door op de foreign key-kolom tevens een `UNIQUE`-constraint te plaatsen, waardoor dezelfde sleutelwaarde nooit tweemaal kan worden gerefereerd.

### Codevoorbeeld
```sql
-- 1 Persoon heeft hoogstens 1 GevoeligeInfo-record
CREATE TABLE GevoeligeInfo (
    persoon_id INT PRIMARY KEY,
    medisch_dossier TEXT,
    CONSTRAINT FK_Persoon FOREIGN KEY (persoon_id) REFERENCES Persoon(id)
);
```
