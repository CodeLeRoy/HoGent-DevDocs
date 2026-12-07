---
type: begrip
slug: "group-by"
titel: "GROUP BY"
beginletter: "G"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis (C#)", "Frontend Web"]
tags: ["select", "aggregeren", "groeperen"]
---

# GROUP BY

De `GROUP BY`-clausule verdeelt rijen met dezelfde waarden in specifieke kolommen in afzonderlijke groepen. Het wordt vrijwel altijd gebruikt in combinatie met aggregaatfuncties (`SUM`, `AVG`, `COUNT`) om berekeningen per categorie of subgroep uit te voeren. Elke kolom in de `SELECT`-lijst die geen deel uitmaakt van een aggregaatfunctie, moet verplicht in de `GROUP BY`-clausule worden opgenomen.

### Over de vakken heen
In **C#** (LINQ) gebruik je hiervoor de methode `.GroupBy(x => x.Eigenschap)` om lijsten van objecten op te splitsen in groepen op basis van een sleutel.

### Codevoorbeeld
```sql
SELECT department_id, COUNT(employee_id) AS aantal_medewerkers
FROM employees
GROUP BY department_id;
```
