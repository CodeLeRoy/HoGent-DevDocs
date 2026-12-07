---
type: begrip
slug: "aggregaatfunctie"
titel: "Aggregaatfunctie"
beginletter: "A"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis (C#)", "Frontend Web"]
tags: ["functies", "select", "wiskunde"]
---

# Aggregaatfunctie

Een aggregaatfunctie is een ingebouwde SQL-functie die een berekening uitvoert over meerdere rijen tegelijk en als resultaat één enkele samenvattende waarde teruggeeft. Veelgebruikte voorbeelden zijn `COUNT()`, `SUM()`, `AVG()`, `MIN()` en `MAX()`. Aggregaatfuncties mogen niet rechtstreeks in een `WHERE`-clausule worden geplaatst, maar wel in een `HAVING`-clausule of `SELECT`-lijst.

### Over de vakken heen
In **C#** (LINQ) komen deze functies exact overeen met methodes zoals `.Count()`, `.Sum()`, `.Average()`, `.Min()` en `.Max()`. In **JavaScript/TypeScript** gebruik je hiervoor vaak de methode `array.reduce()`.

### Codevoorbeeld
```sql
SELECT department_id, AVG(salary) AS gemiddeld_loon
FROM employees
GROUP BY department_id;
```
