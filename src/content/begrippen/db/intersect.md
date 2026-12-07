---
type: begrip
slug: "intersect"
titel: "INTERSECT"
beginletter: "I"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Wiskunde voor IT", "Programmeren Gevorderd (C#)"]
tags: ["verzamelingen", "select", "operatoren"]
---

# INTERSECT

`INTERSECT` is een verzamelingsoperator die uitsluitend de gemeenschappelijke rijen retourneert die in de resultaten van twee afzonderlijke queries voorkomen. Eventuele records die slechts in één van beide queries aanwezig zijn, worden weggefilterd. Beide queries moeten hetzelfde aantal kolommen en corresponderende datatypes hebben.

### Over de vakken heen
In **Wiskunde voor IT** is dit de doorsnede van twee verzamelingen (\(A \cap B\)). In **C#** (LINQ) bereik je dit met de methode `lijstA.Intersect(lijstB)`.

### Codevoorbeeld
```sql
SELECT employee_id, last_name, salary 
FROM employees 
WHERE salary > 15000
INTERSECT
SELECT employee_id, last_name, salary 
FROM employees 
WHERE salary > 20000
ORDER BY salary;
```
