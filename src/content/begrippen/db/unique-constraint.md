---
type: begrip
slug: "unique-constraint"
titel: "UNIQUE-constraint"
beginletter: "U"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Softwareontwerp", "Programmeren Gevorderd (C#)"]
tags: ["constraints", "integriteit", "sleutels"]
---

# UNIQUE-constraint

De `UNIQUE`-constraint is een integriteitsregel die garandeert dat alle waarden in een bepaalde kolom (of kolomcombinatie) verschillend zijn van elkaar. In tegenstelling tot een `PRIMARY KEY` mag een `UNIQUE`-kolom wél één of meerdere `NULL`-waarden bevatten en kan een tabel meerdere `UNIQUE`-constraints hebben. Achterliggend maakt de databank automatisch een unieke index aan op deze kolom.

### Over de vakken heen
In **Softwareontwerp** pas je dit toe op alternatieve unieke sleutels (zoals een e-mailadres, rijksregisternummer of IBAN-rekeningnummer) om dubbele registraties te voorkomen.

### Codevoorbeeld
```sql
CREATE TABLE gebruikers (
    id INT PRIMARY KEY AUTO_INCREMENT,
    gebruikersnaam VARCHAR(30) NOT NULL,
    email VARCHAR(100) NOT NULL,
    CONSTRAINT uq_gebruikers_email UNIQUE (email)
);
```
