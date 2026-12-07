---
type: begrip
slug: "distinct"
titel: "DISTINCT"
beginletter: "D"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis (C#)"]
tags: ["select", "querying", "duplicaten"]
---

# DISTINCT

`DISTINCT` is een clausule die direct achter het `SELECT`-trefwoord wordt geplaatst om dubbele resultaatrijen uit de uiteindelijke resultatenset te filteren. Hierdoor bevat de resulterende tabel uitsluitend unieke combinaties van de geselecteerde kolomwaarden. Het filteren gebeurt pas nadat de data uit de onderliggende tabellen is opgehaald.

### Over de vakken heen
In **C#** (LINQ) gebruik je hiervoor de extensiemethode `.Distinct()` op een collectie om dubbele objecten of waarden te verwijderen.

### Codevoorbeeld
```sql
SELECT DISTINCT department_id
FROM employees
ORDER BY department_id;
```
