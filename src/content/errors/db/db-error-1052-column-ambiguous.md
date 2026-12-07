---
type: error
slug: "db-error-1052-column-ambiguous"
foutcode: "ERROR 1052 (23000): Column in field list is ambiguous"
titel: "Dubbelzinnige kolomnaam bij JOIN"
vak: "DB"
semester: "SEM1"
gerelateerde_begrippen: ["inner-join", "left-join", "cross-join"]
tags: ["joins", "aliassen", "qualifying"]
---

# ERROR 1052 (23000): Column in field list is ambiguous

### Waarom gebeurt dit?
Je voert een query uit over twee of meer tabellen waarin een kolom met exact dezelfde naam voorkomt (bijvoorbeeld `id`, `naam` of `department_id`), zonder expliciet aan te duiden uit welke tabel je die kolom wilt ophalen.

### Hoe los je het meteen op?
Kwalificeer ("qualify") de kolomnaam altijd met de tabelnaam of tabelalias (bv. `e.department_id`).

```sql
-- ❌ Fout: department_id bestaat zowel in employees als in departments
SELECT department_id, department_name
FROM employees e
JOIN departments d ON e.department_id = d.department_id;

-- ✅ Goed: kolomnaam expliciet geprefixt met de tabelalias
SELECT e.department_id, d.department_name
FROM employees e
JOIN departments d ON e.department_id = d.department_id;
```
