---
type: begrip
slug: "exists"
titel: "EXISTS"
beginletter: "E"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis (C#)"]
tags: ["subqueries", "filteren", "performantie"]
---

# EXISTS

`EXISTS` is een booleaanse operator die controleert of een subquery ten minste één rij als resultaat oplevert. Zodra de database één overeenkomstige rij vindt, evalueert de conditie naar `TRUE` en stopt de verdere evaluatie voor die rij. Dit maakt `EXISTS` uitermate performant bij gecorreleerde subqueries.

### Over de vakken heen
In **C#** (LINQ) gebruik je de methode `.Any(item => ...)` om na te gaan of een collectie ten minste één element bevat dat aan een bepaalde conditie voldoet.

### Codevoorbeeld
```sql
SELECT *
FROM departments d
WHERE EXISTS (
    SELECT *
    FROM employees e
    WHERE e.salary > 11000
      AND e.department_id = d.department_id
);
```
