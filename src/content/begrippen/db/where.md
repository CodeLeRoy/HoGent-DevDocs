---
type: begrip
slug: "where"
titel: "WHERE"
beginletter: "W"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis (C#)", "Frontend Web"]
tags: ["where", "filteren", "select"]
---

# WHERE

De `WHERE`-clausule wordt gebruikt om rijen in een tabel te filteren op basis van één of meerdere logische voorwaarden vóórdat verdere verwerking plaatsvindt. Alleen records waarvoor de evaluatie `TRUE` oplevert, worden meegenomen. De clausule kan worden toegepast bij `SELECT`-, `UPDATE`- en `DELETE`-instructies, maar mag geen aggregaatfuncties bevatten.

### Over de vakken heen
In **C#** (LINQ) en in **JavaScript** komt dit exact overeen met respectievelijk de `.Where(x => ...)` extensiemethode en de `array.filter(...)` functie.

### Codevoorbeeld
```sql
SELECT last_name, salary, department_id
FROM employees
WHERE department_id = 80 
  AND salary >= 10000;
```
