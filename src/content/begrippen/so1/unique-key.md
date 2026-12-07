---
type: begrip
slug: "unique-key"
titel: "Unique Key (U)"
beginletter: "U"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Databanken"]
tags: ["erd", "databanken", "sleutels"]
---

# Unique Key

Een Unique Key is een constraint op een kolom of combinatie van kolommen die garandeert dat elke ingevoerde waarde maximaal één keer voorkomt in de volledige tabel. In tegenstelling tot de Primary Key mag een Unique Key in veel systemen optioneel zijn (`NULL` toelaten) en kunnen er meerdere unieke sleutels per tabel bestaan.

### Over de vakken heen
In **SQL** gebruik je `UNIQUE` voor natuurlijke sleutels zoals een `rijksregisternummer`, `e-mailadres` of `chassisnummer`, terwijl de primaire sleutel een intern autonummer blijft.

### Codevoorbeeld
```sql
CREATE TABLE Gebruiker (
    id INT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,      -- U*
    email VARCHAR(100) NOT NULL UNIQUE        -- U*
);
```
