---
type: begrip
slug: "except"
titel: "EXCEPT"
beginletter: "E"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Wiskunde voor IT", "Programmeren Gevorderd (C#)"]
tags: ["verzamelingen", "select", "operatoren"]
---

# EXCEPT

`EXCEPT` is een verzamelingsoperator die de rijen van een tweede query aftrekt van het resultaat van een eerste query. Het resultaat bevat enkel de unieke rijen die wel in het eerste query-resultaat voorkomen, maar niet in het tweede. Om `EXCEPT` te kunnen gebruiken moeten beide `SELECT`-instructies hetzelfde aantal kolommen en compatibele datatypes bevatten.

### Over de vakken heen
In **Wiskunde voor IT** komt dit overeen met het verschil tussen twee verzamelingen (\(A \setminus B\)). In **C#** (LINQ) gebruik je hiervoor de methode `.Except()`.

### Codevoorbeeld
```sql
SELECT employee_id, last_name, salary 
FROM employees 
WHERE salary > 15000
EXCEPT
SELECT employee_id, last_name, salary 
FROM employees 
WHERE salary > 20000
ORDER BY salary;
```
