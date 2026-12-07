---
type: error
slug: "db-error-1242-subquery-multiple-rows"
foutcode: "ERROR 1242 (21000): Subquery returns more than 1 row"
titel: "Subquery levert meerdere rijen op bij scalaire vergelijking"
vak: "DB"
semester: "SEM1"
gerelateerde_begrippen: ["subquery", "where"]
tags: ["subqueries", "operatoren", "examenvalkuil"]
---

# ERROR 1242 (21000): Subquery returns more than 1 row

### Waarom gebeurt dit?
Je gebruikt een klassieke vergelijkingsoperator (`=`, `!=`, `<`, `>`) in combinatie met een subquery die in de praktijk meerdere rijen teruggeeft. Een scalaire operator kan slechts met exact één waarde vergelijken.

### Hoe los je het meteen op?
Vervang de vergelijkingsoperator `=` door de verzamelingsoperator **`IN`** (of `NOT IN`). Zoals de cursus stelt: *"Bij twijfel verkiezen we 'IN' boven '='"*.

```sql
-- ❌ Fout: de subquery geeft departementen 10 en 20 terug
SELECT last_name, department_id
FROM employees
WHERE department_id = (
    SELECT department_id 
    FROM departments 
    WHERE department_name IN ('Marketing', 'Administration')
);

-- ✅ Goed: gebruik IN in plaats van =
SELECT last_name, department_id
FROM employees
WHERE department_id IN (
    SELECT department_id 
    FROM departments 
    WHERE department_name IN ('Marketing', 'Administration')
);
```
