---
type: begrip
slug: "between"
titel: "BETWEEN"
beginletter: "B"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis (C#)"]
tags: ["filteren", "where", "operatoren"]
---

# BETWEEN

`BETWEEN` is een logische vergelijkingsoperator in de `WHERE`-clausule waarmee gecontroleerd wordt of een waarde binnen een bepaald bereik ligt. Daarbij zijn zowel de begin- als de eindgrens altijd inbegrepen (inclusief). Deze operator kan worden gecombineerd met `NOT` om waarden buiten het bereik op te halen.

### Over de vakken heen
In **C#** bestaat er geen ingebouwd `between`-trefwoord; daar schrijf je een logische expressie met `&&` (`waarde >= min && waarde <= max`). In SQL is `BETWEEN` compacter en leesbaarder voor bereikcontroles op getallen of datums.

### Codevoorbeeld
```sql
SELECT last_name, salary
FROM employees
WHERE salary BETWEEN 3000 AND 8000;
```
