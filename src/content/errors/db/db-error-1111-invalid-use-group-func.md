---
type: error
slug: "db-error-1111-invalid-use-group-func"
foutcode: "ERROR 1111 (HY000): Invalid use of group function"
titel: "Aggregaatfunctie gebruikt in WHERE-clausule"
vak: "DB"
semester: "SEM1"
gerelateerde_begrippen: ["where", "having", "aggregaatfunctie", "subquery"]
tags: ["where", "having", "examenvalkuil"]
---

# ERROR 1111 (HY000): Invalid use of group function

### Waarom gebeurt dit?
Je probeert een aggregaatfunctie zoals `AVG()`, `COUNT()`, of `SUM()` rechtstreeks in de `WHERE`-clausule te plaatsen. De `WHERE`-clausule filtert individuele rijen *vóórdat* er groepen gevormd of aggregaten berekend zijn, waardoor deze functies daar niet toegelaten zijn.

### Hoe los je het meteen op?
Wil je filteren op het resultaat van een berekening over de hele tabel? Gebruik een **subquery**. Wil je filteren op groepen na een `GROUP BY`? Gebruik **`HAVING`**.

```sql
-- ❌ Fout: aggregaatfunctie in WHERE
SELECT last_name, salary
FROM employees
WHERE salary > AVG(salary);

-- ✅ Goed: gebruik een subquery
SELECT last_name, salary
FROM employees
WHERE salary > (SELECT AVG(salary) FROM employees);
```
