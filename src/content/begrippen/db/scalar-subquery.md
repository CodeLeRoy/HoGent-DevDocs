---
type: begrip
slug: "scalar-subquery"
titel: "Scalar Subquery"
beginletter: "S"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis (C#)"]
tags: ["subqueries", "select", "querying"]
---

# Scalar Subquery

Een scalaire subquery is een subquery die in de `SELECT`-clausule van een hoofdquery wordt geplaatst en per rij exact één enkele waarde retourneert. Als de subquery kolommen van de outer query aanspreekt (een gecorreleerde subquery), wordt deze voor elke afzonderlijke rij opnieuw berekend. Vanwege de lagere performantie bij grote datasets is het vaak beter om dit op te lossen met een `LEFT JOIN`.

### Over de vakken heen
In **C#** is dit vergelijkbaar met het ophalen van een gerelateerde eigenschap via een inline method-call of berekende property in een LINQ-projectie (`.Select(e => new { e.Naam, Dept = GetDept(e.DeptId) })`).

### Codevoorbeeld
```sql
SELECT employee_id, last_name,
    (SELECT department_name 
     FROM departments d 
     WHERE d.department_id = e.department_id) AS afdeling
FROM employees e;
```
