---
type: begrip
slug: "cross-join"
titel: "Cross Join"
beginletter: "C"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Wiskunde voor IT", "Softwareontwerp"]
tags: ["joins", "verzamelingen", "select"]
---

# Cross Join

Een cross join berekent het cartesisch product van twee tabellen, waarbij elke rij uit de eerste tabel gekoppeld wordt aan iedere rij uit de tweede tabel. Dit type join bevat geen koppelvoorwaarde (`ON`-clausule). Het resultaat bevat een aantal rijen gelijk aan het product van het aantal rijen van beide afzonderlijke tabellen.

### Over de vakken heen
In **Wiskunde voor IT** leer je dit als het cartesisch product (\(A \times B\)) binnen de verzamelingenleer. In **C#** bereik je hetzelfde resultaat met een geneste `foreach`-lus over twee collecties.

### Codevoorbeeld
```sql
SELECT e.last_name, d.department_name
FROM employees e
CROSS JOIN departments d;
```
