---
type: begrip
slug: "limit"
titel: "LIMIT"
beginletter: "L"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Frontend Web", "Programmeren Basis (C#)"]
tags: ["select", "paginatie", "querying"]
---

# LIMIT

`LIMIT` is een clausule die aan het einde van een SQL-query wordt geplaatst om het maximumaantal geretourneerde rijen te beperken. Door een optionele `OFFSET` op te geven, kan worden aangegeven hoeveel rijen moeten worden overgeslagen alvorens resultaten terug te geven. Dit vormt de standaardtechniek voor het bouwen van databank-paginering in applicaties.

### Over de vakken heen
In **C#** (LINQ) komt paginatie exact hiermee overeen door de methodes `.Skip(offset).Take(count)` na elkaar aan te roepen.

### Codevoorbeeld
```sql
-- Haal pagina 2 op (rij 11 t/m 20):
SELECT last_name, salary
FROM employees
ORDER BY salary DESC
LIMIT 10 OFFSET 10;
```
