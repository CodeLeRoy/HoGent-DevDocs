---
type: begrip
slug: "left-join"
titel: "Left (Outer) Join"
beginletter: "L"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Softwareontwerp", "Programmeren Gevorderd (C#)"]
tags: ["joins", "relaties", "null"]
---

# Left (Outer) Join

Een `LEFT JOIN` (of `LEFT OUTER JOIN`) selecteert alle rijen uit de linkertabel, ongeacht of er een overeenkomst is in de rechtertabel. Indien er in de rechtertabel geen overeenkomstige rij bestaat, worden de kolommen van die rechtertabel opgevuld met `NULL`-waarden. Hiermee voorkom je dat records verloren gaan die (nog) geen gekoppelde data bezitten.

### Over de vakken heen
In **Softwareontwerp** gebruik je een left join wanneer een relatie optioneel is (cardinaliteit 0..1 of 0..*), zoals een klant die nog geen bestellingen heeft geplaatst. In C# (LINQ) simuleer je dit met `GroupJoin()` in combinatie met `.DefaultIfEmpty()`.

### Codevoorbeeld
```sql
SELECT e.last_name, d.department_name
FROM employees e
LEFT JOIN departments d ON e.department_id = d.department_id;
```
