---
type: begrip
slug: "update"
titel: "UPDATE"
beginletter: "U"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Softwareontwerp", "Programmeren Basis (C#)"]
tags: ["dml", "crud", "wijzigen"]
---

# UPDATE

`UPDATE` is het DML-statement waarmee bestaande waarden in één of meerdere kolommen van bestaande records worden gewijzigd. Via het trefwoord `SET` ken je nieuwe waarden toe, en via de `WHERE`-clausule bepaal je welke rijen moeten worden aangepast. Zonder `WHERE`-clausule worden alle rijen in de tabel bijgewerkt.

### Over de vakken heen
In **Softwareontwerp** en **C#** wijzig je eerst eigenschappen van een object in het geheugen (`klant.Adres = "Nieuw Adres"`), waarna het ORM dit bij het opslaan vertaalt naar een SQL `UPDATE`-statement.

### Codevoorbeeld
```sql
UPDATE employees
SET salary = salary * 1.05
WHERE department_id = 80;
```
