---
type: begrip
slug: "select"
titel: "SELECT"
beginletter: "S"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis (C#)", "Web Development"]
tags: ["select", "dql", "crud"]
---

# SELECT

`SELECT` is de belangrijkste en meest gebruikte instructie in SQL en dient om gegevens op te vragen (lezen) uit één of meerdere tabellen. Je specificeert hiermee welke kolommen, expressies of functies moeten worden weergegeven en uit welke tabellen (`FROM`). Het statement kan worden uitgebreid met joins, filtercondities, groeperingen en sorteerclausules.

### Over de vakken heen
In **C#** (LINQ) komt de SQL `SELECT` overeen met `.Select()` voor projectie en transformatie van objecten. Het vormt de basis van de "Read"-stap binnen CRUD.

### Codevoorbeeld
```sql
SELECT first_name, last_name, salary * 12 AS jaarloon
FROM employees
WHERE department_id = 90;
```
