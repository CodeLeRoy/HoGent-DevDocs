---
type: begrip
slug: "union"
titel: "UNION (en UNION ALL)"
beginletter: "U"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Wiskunde voor IT", "Programmeren Basis (C#)"]
tags: ["verzamelingen", "select", "operatoren"]
---

# UNION (en UNION ALL)

`UNION` is een verzamelingsoperator waarmee de resultaten van twee of meer `SELECT`-queries worden samengevoegd tot één enkele resultatenset, waarbij dubbele records automatisch worden gefilterd. Indien je dubbele rijen wél wilt behouden (wat sneller is omdat er niet ontdubbeld hoeft te worden), gebruik je `UNION ALL`. Beide queries moeten verplicht hetzelfde aantal kolommen en compatibele datatypes bevatten.

### Over de vakken heen
In **Wiskunde voor IT** is dit de vereniging van twee verzamelingen (\(A \cup B\)). In **C#** (LINQ) komt `UNION` overeen met `.Union()`, terwijl `UNION ALL` overeenkomt met `.Concat()`.

### Codevoorbeeld
```sql
SELECT department_name AS naam FROM departments WHERE manager_id >= 200
UNION
SELECT last_name AS naam FROM employees WHERE manager_id >= 200
ORDER BY naam;
```
