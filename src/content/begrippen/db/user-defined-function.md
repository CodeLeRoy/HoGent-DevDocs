---
type: begrip
slug: "user-defined-function"
titel: "User-Defined Function (UDF)"
beginletter: "U"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis (C#)", "Softwareontwerp"]
tags: ["functies", "berekeningen", "udf"]
---

# User-Defined Function (UDF)

Een User-Defined Function (UDF) is een zelfgeschreven functie die wordt opgeslagen in de databank en direct kan worden aangeroepen binnen SQL-expressies (zoals in `SELECT` of `WHERE`). In tegenstelling tot stored procedures moet een functie altijd een `RETURNS`-clausule hebben en via `RETURN` verplicht één waarde teruggeven. MySQL ondersteunt enkel scalaire functies (functies die één waarde retourneren).

### Over de vakken heen
In **C#** komt dit exact overeen met een methode met een return-type (geen `void`), zoals `public int BerekenLeeftijd(DateTime geboortedatum)`.

### Codevoorbeeld
```sql
DELIMITER //
CREATE FUNCTION CalculateAge(birthDate DATE)
RETURNS INT
DETERMINISTIC
READS SQL DATA
BEGIN
    RETURN TIMESTAMPDIFF(YEAR, birthDate, CURDATE());
END //
DELIMITER ;

-- Gebruik:
-- SELECT naam, CalculateAge(geboortedatum) AS leeftijd FROM auteurs;
```
