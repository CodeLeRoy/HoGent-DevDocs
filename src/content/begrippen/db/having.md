---
type: begrip
slug: "having"
titel: "HAVING"
beginletter: "H"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis (C#)"]
tags: ["filteren", "group-by", "aggregaten"]
---

# HAVING

`HAVING` is een filterclausule die specifiek wordt gebruikt om resultaten te filteren nádat een `GROUP BY` is toegepast. In tegenstelling tot de `WHERE`-clausule mag een `HAVING`-voorwaarde wél aggregaatfuncties bevatten (zoals `COUNT()` of `AVG()`). `WHERE` filtert dus individuele rijen vóór het groeperen, terwijl `HAVING` complete groepen filtert.

### Over de vakken heen
In **C#** (LINQ) schrijf je dit als een `.Where()`-filter die volgt *nadat* je eerst een `.GroupBy()` hebt uitgevoerd, bijvoorbeeld `.GroupBy(...).Where(g => g.Count() >= 5)`.

### Codevoorbeeld
```sql
SELECT department_id, AVG(salary) AS gem_loon
FROM employees
GROUP BY department_id
HAVING AVG(salary) > 5000;
```
