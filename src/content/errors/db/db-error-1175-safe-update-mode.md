---
type: error
slug: "db-error-1175-safe-update-mode"
foutcode: "ERROR 1175 (HY000): You are using safe update mode and you tried to update a table without a WHERE that uses a KEY column"
titel: "Safe Update blokkeert bulk UPDATE of DELETE"
vak: "DB"
semester: "SEM1"
gerelateerde_begrippen: ["update", "delete", "primary-key"]
tags: ["workbench", "dbeaver", "veiligheid"]
---

# ERROR 1175 (HY000): You are using safe update mode and you tried to update a table without a WHERE that uses a KEY column

### Waarom gebeurt dit?
MySQL Workbench (en actieve SQL-sessies met `sql_safe_updates = 1`) beschermt je tegen het per ongeluk overschrijven of wissen van een volledige tabel. Een `UPDATE`- of `DELETE`-instructie wordt geweigerd als er geen `WHERE`-clausule aanwezig is die filtert op een sleutelkolom (zoals de `PRIMARY KEY`).

### Hoe los je het meteen op?
Filter expliciet op een primaire sleutel in je `WHERE`-clausule, of schakel de safe update-modus tijdelijk uit voor de sessie.

```sql
-- ❌ Fout (in Safe Mode): filtert niet op een sleutelkolom
UPDATE my_employees 
SET salary = salary * 1.10;

-- ✅ Goed optie A: filter op een primaire sleutel
UPDATE my_employees 
SET salary = salary * 1.10 
WHERE employee_id = 100;

-- ✅ Goed optie B: Safe Updates uitschakelen voor de sessie
SET SQL_SAFE_UPDATES = 0;
UPDATE my_employees SET salary = salary * 1.10;
SET SQL_SAFE_UPDATES = 1;
```
