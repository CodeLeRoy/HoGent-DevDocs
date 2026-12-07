---
type: begrip
slug: "delete"
titel: "DELETE"
beginletter: "D"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Softwareontwerp", "Programmeren Gevorderd (C#)"]
tags: ["dml", "crud", "beheer"]
---

# DELETE

`DELETE` is een DML-instructie (Data Manipulation Language) waarmee je één of meerdere specifieke rijen uit een tabel verwijdert op basis van een filtervoorwaarde. Als je de `WHERE`-clausule weglaat, worden alle rijen uit de tabel gewist, maar de tabelstructuur blijft bestaan. Verwijderingen via `DELETE` kunnen binnen een actieve transactie ongedaan worden gemaakt met `ROLLBACK`.

### Over de vakken heen
In **Softwareontwerp** bespreek je het verschil tussen een "hard delete" (fysiek verwijderen met SQL `DELETE`) en een "soft delete" (waarbij een booleaanse kolom `is_actief = 0` wordt gezet met `UPDATE`).

### Codevoorbeeld
```sql
DELETE FROM employees
WHERE department_id = 50 AND salary < 2500;
```
