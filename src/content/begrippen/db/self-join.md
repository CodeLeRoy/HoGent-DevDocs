---
type: begrip
slug: "self-join"
titel: "Self-Join"
beginletter: "S"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Softwareontwerp", "Datastructuren"]
tags: ["joins", "relaties", "aliassen"]
---

# Self-Join

Een self-join is een techniek waarbij een tabel met zichzelf wordt gejoind via een `INNER JOIN` of `LEFT JOIN`. Dit wordt gebruikt wanneer een entiteit een hiërarchische of recursieve relatie heeft met zichzelf, zoals een werknemer die verwijst naar een manager in dezelfde tabel. Om verwarring tussen de twee instanties van de tabel te voorkomen, is het gebruik van tabelaliassen hierbij verplicht.

### Over de vakken heen
In **Softwareontwerp** modelleer je dit als een uniaire relatie of recursieve associatie op een entiteit (bijvoorbeeld een organisatiestructuur of categorieboom).

### Codevoorbeeld
```sql
SELECT e.last_name AS werknemer, m.last_name AS manager
FROM employees e
JOIN employees m ON e.manager_id = m.employee_id;
```
