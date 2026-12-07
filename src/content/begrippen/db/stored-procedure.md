---
type: begrip
slug: "stored-procedure"
titel: "Stored Procedure"
beginletter: "S"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis (C#)", "Softwareontwerp"]
tags: ["stored-procedures", "automatisering", "beveiliging"]
---

# Stored Procedure

Een stored procedure is een verzameling SQL-instructies die onder een specifieke naam in de databank wordt opgeslagen en als één eenheid kan worden aangeroepen via het statement `CALL`. Procedures kunnen invoer- (`IN`) en uitvoerparameters (`OUT`) accepteren en ondersteunen procedurele structuren zoals `IF`-voorwaarden en lussen. Ze automatiseren herhalende datataken en schermen onderliggende tabellen af voor eindgebruikers.

### Over de vakken heen
In **C#** kun je een stored procedure vergelijken met een `void`-methode die parameters accepteert en eventueel via `out`-parameters waarden teruggeeft. In de architectuur moet je echter waken voor te veel bedrijfslogica ("business logic") in de databank.

### Codevoorbeeld
```sql
DELIMITER //
CREATE PROCEDURE CountBooksByCategory(
    IN catName VARCHAR(20), 
    OUT bookCount INT
)
BEGIN
    SELECT COUNT(*) INTO bookCount
    FROM boeken b
    INNER JOIN categorien c ON b.cat_id = c.id
    WHERE c.label = catName;
END //
DELIMITER ;

-- Aanroep:
-- CALL CountBooksByCategory('fictie', @totaal);
-- SELECT @totaal;
```
