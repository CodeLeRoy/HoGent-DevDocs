---
type: begrip
slug: "order-by"
titel: "ORDER BY"
beginletter: "O"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis (C#)", "Frontend Web"]
tags: ["select", "sorteren", "querying"]
---

# ORDER BY

`ORDER BY` is de SQL-clausule waarmee je de rijen van een resultatenset sorteert op basis van één of meerdere kolommen of aliassen. Standaard worden gegevens oplopend gesorteerd (`ASC`), maar met het trefwoord `DESC` kan expliciet een aflopende sortering worden gekozen. Zonder `ORDER BY` is de volgorde van de rijen in een relationele databank per definitie onvoorspelbaar.

### Over de vakken heen
In **C#** (LINQ) gebruik je `.OrderBy()` en `.OrderByDescending()`, eventueel gevolgd door `.ThenBy()` voor meervoudige sortering. In **JavaScript** gebruik je `array.sort()`.

### Codevoorbeeld
```sql
SELECT last_name, department_id, salary
FROM employees
ORDER BY department_id ASC, salary DESC;
```
