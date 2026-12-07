---
type: begrip
slug: "subquery"
titel: "Subquery"
beginletter: "S"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis (C#)", "Softwareontwerp"]
tags: ["subqueries", "select", "nesting"]
---

# Subquery

Een subquery (of subselect) is een query die genest is binnen een andere SQL-instructie en altijd tussen ronde haakjes staat. Een subquery kan een enkele waarde, een lijst van waarden of een complete virtuele tabel (inline view) vervangen. Ze kunnen voorkomen in de `WHERE`-, `HAVING`-, `FROM`- of `SELECT`-clausule.

### Over de vakken heen
In **C#** komt dit overeen met geneste expressies of hulpmethodes die binnen een LINQ-query worden aangeroepen om een tussenresultaat te berekenen.

### Codevoorbeeld
```sql
SELECT last_name, salary
FROM employees
WHERE salary > (SELECT AVG(salary) FROM employees);
```
