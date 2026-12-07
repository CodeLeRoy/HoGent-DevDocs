---
type: begrip
slug: "derde-normaalvorm"
titel: "Derde Normaalvorm (3NF)"
beginletter: "D"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Databanken"]
tags: ["erd", "normalisatie", "databanken"]
---

# Derde Normaalvorm (3NF)

Een relationele databank staat in de Derde Normaalvorm (3NF) als de tabel reeds voldoet aan 2NF én geen enkel niet-sleutelattribuut transitief afhankelijk is van de primaire sleutel via een ander niet-sleutelattribuut. Met andere woorden: een veld mag geen verdere specificatie zijn van een kolom die zelf geen Primary Key is.

### Over de vakken heen
In **Databanken** betekent 3NF dat gegevens zoals `Gemeente` en `Provincie` niet rechtstreeks in een `Klant`-tabel horen als ze afhankelijk zijn van `Postcode`; ze worden afgesplitst naar een aparte opzoektabel om update-anomalieën te vermijden.

### Codevoorbeeld
```sql
-- Opgesplitst naar 3NF: StateFlower hangt af van State, niet direct van City ID
CREATE TABLE State (
    state_id INT PRIMARY KEY,
    name VARCHAR(50),
    flower VARCHAR(50)
);

CREATE TABLE City (
    id INT PRIMARY KEY,
    name VARCHAR(50),
    state_id INT FOREIGN KEY REFERENCES State(state_id)
);
```
