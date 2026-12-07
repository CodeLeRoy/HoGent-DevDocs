---
type: begrip
slug: "right-join"
titel: "Right (Outer) Join"
beginletter: "R"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Softwareontwerp"]
tags: ["joins", "relaties", "null"]
---

# Right (Outer) Join

Een `RIGHT JOIN` (of `RIGHT OUTER JOIN`) selecteert alle records uit de rechtertabel en vult deze aan met overeenkomstige gegevens uit de linkertabel. Indien een rij uit de rechtertabel geen match heeft in de linkertabel, worden de linkerkolommen weergegeven als `NULL`. In praktijk wordt vrijwel altijd gekozen voor een `LEFT JOIN` door de tabellen simpelweg van plaats te wisselen in de `FROM`-clausule.

### Over de vakken heen
In **Softwareontwerp** toont dit hetzelfde relationele concept als een left join, maar bekeken vanuit de entiteit aan de 'vele'- of 'rechter'-zijde van het schema.

### Codevoorbeeld
```sql
SELECT e.last_name, d.department_name
FROM employees e
RIGHT JOIN departments d ON e.department_id = d.department_id;
```
