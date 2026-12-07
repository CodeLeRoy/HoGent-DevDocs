---
type: error
slug: "db-error-1055-full-group-by"
foutcode: "ERROR 1055 (42000): Expression of SELECT list is not in GROUP BY clause and contains nonaggregated column"
titel: "Niet-gegroepeerde kolom in SELECT bij GROUP BY"
vak: "DB"
semester: "SEM1"
gerelateerde_begrippen: ["group-by", "having", "aggregaatfunctie"]
tags: ["group-by", "sql-mode", "examenvalkuil"]
---

# ERROR 1055 (42000): Expression of SELECT list is not in GROUP BY clause and contains nonaggregated column

### Waarom gebeurt dit?
Je selecteert een gewone kolom in je `SELECT`-clausule die niet voorkomt in de `GROUP BY`-clausule en ook niet is ingepakt in een aggregaatfunctie (zoals `COUNT()`, `SUM()`, `AVG()`). MySQL weet bij het samenvoegen van meerdere rijen tot één groep niet welke individuele waarde getoond moet worden en weigert de query onder de standaard `ONLY_FULL_GROUP_BY` SQL-modus.

### Hoe los je het meteen op?
Voeg de ontbrekende kolom toe aan de `GROUP BY`-clausule, of pas er een passende aggregaatfunctie op toe.

```sql
-- ❌ Fout: last_name staat niet in GROUP BY en is niet geaggregeerd
SELECT department_id, last_name, AVG(salary)
FROM employees
GROUP BY department_id;

-- ✅ Goed: alle niet-geaggregeerde kolommen staan in GROUP BY
SELECT department_id, AVG(salary) AS gemiddeld_loon
FROM employees
GROUP BY department_id;
```
