---
type: error
slug: "db-error-1064-syntax-delimiter"
foutcode: "ERROR 1064 (42000): You have an error in your SQL syntax near '' at line..."
titel: "Syntaxisfout door ontbrekende of onjuiste DELIMITER"
vak: "DB"
semester: "SEM1"
gerelateerde_begrippen: ["delimiter", "stored-procedure", "trigger", "user-defined-function"]
tags: ["delimiter", "stored-procedures", "triggers"]
---

# ERROR 1064 (42000): You have an error in your SQL syntax near '' at line...

### Waarom gebeurt dit?
Bij het aanmaken van een stored procedure, functie of trigger bevat de body meerdere interne puntkomma's (`;`). Als je de standaard command-line delimiter niet vooraf wijzigt, ziet de SQL-parser de allereerste interne puntkomma al als het einde van het `CREATE`-statement, waardoor de definitie halverwege afbreekt met een syntaxisfout.

### Hoe los je het meteen op?
Verander vooraf de instructiedelimiter naar bijvoorbeeld `//` of `$$`, sluit de routine af met die nieuwe delimiter, en zet hem daarna weer terug op `;`.

```sql
-- ❌ Fout: parser breekt af bij de eerste puntkomma na de SELECT
CREATE PROCEDURE GetAllBooks()
BEGIN
    SELECT * FROM boeken;
END;

-- ✅ Goed: DELIMITER tijdelijk aanpassen
DELIMITER //
CREATE PROCEDURE GetAllBooks()
BEGIN
    SELECT * FROM boeken;
END //
DELIMITER ;
```
