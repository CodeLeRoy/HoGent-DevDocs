---
type: begrip
slug: "like"
titel: "LIKE"
beginletter: "L"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis (C#)", "Web Development"]
tags: ["filteren", "strings", "where"]
---

# LIKE

`LIKE` is een zoekoperator in de `WHERE`-clausule waarmee je tekstkolommen filtert op basis van een patroon. Hierbij worden twee speciale wildcards gebruikt: `%` (voor nul, één of meerdere willekeurige karakters) en `_` (voor exact één willekeurig karakter). In MySQL is de evaluatie standaard niet hoofdlettergevoelig (case-insensitive).

### Over de vakken heen
In **C#** gebruik je voor eenvoudige patronen string-methodes zoals `.StartsWith()`, `.EndsWith()` of `.Contains()`. Voor complexere patronen gebruik je Regular Expressions (`Regex`).

### Codevoorbeeld
```sql
SELECT first_name, last_name
FROM employees
WHERE phone_number LIKE '650%' 
  AND last_name LIKE '_a%';
```
