---
type: begrip
slug: "check-constraint"
titel: "CHECK-constraint"
beginletter: "C"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Softwareontwerp", "Programmeren Gevorderd (C#)"]
tags: ["integriteit", "constraints", "validatie"]
---

# CHECK-constraint

Een `CHECK`-constraint is een integriteitsregel die op kolom- of tabelniveau wordt gedefinieerd om te verifiëren of ingevoerde waarden aan een logische voorwaarde voldoen. Als een `INSERT`- of `UPDATE`-instructie resulteert in een evaluatie naar onwaar (`FALSE`), weigert het RDBMS de bewerking en genereert een foutmelding. Hiermee dwing je bedrijfsregels direct af op het niveau van het databankschema.

### Over de vakken heen
In **C#** en objectgeoriënteerd programmeren vertaal je dit naar validatielogica in de properties of setters van een domeinklasse (bijvoorbeeld `if (waarde < 0) throw new ArgumentException()`).

### Codevoorbeeld
```sql
CREATE TABLE regio (
    id DECIMAL(3) NOT NULL,
    naam VARCHAR(50) NOT NULL,
    CONSTRAINT reg_id_pk PRIMARY KEY (id),
    CONSTRAINT reg_naam_chk CHECK (LENGTH(naam) > 5)
);
```
