---
type: error
slug: "db-valkuil-order-by-quotes"
foutcode: "EXAMENVALKUIL: Sortering wordt stilzwijgend genegeerd bij quotes in ORDER BY"
titel: "Aanhalingstekens rond aliassen in ORDER BY"
vak: "DB"
semester: "SEM1"
gerelateerde_begrippen: ["order-by", "select"]
tags: ["order-by", "aliassen", "examenvalkuil"]
---

# EXAMENVALKUIL: Sortering wordt stilzwijgend genegeerd bij quotes in ORDER BY

### Waarom gebeurt dit?
Wanneer je een kolomalias tussen enkele of dubbele quotes (`'...'` of `"..."`) plaatst in de `ORDER BY`- of `GROUP BY`-clausule, interpreteert MySQL dit als een statische tekststring (constante) en niet als de kolomnaam. MySQL geeft géén foutmelding, maar **negeert de sortering volledig**.

### Hoe los je het meteen op?
Gebruik nooit quotes rond aliassen in de `ORDER BY`. Vermijd spaties in kolomaliassen zodat quotes niet nodig zijn.

```sql
-- ❌ Fout: MySQL sorteert op de constante string en negeert de volgorde
SELECT last_name, 12 * salary + 1000 AS Jaarloon
FROM employees
ORDER BY 'Jaarloon' DESC;

-- ✅ Goed: alias zonder aanhalingstekens
SELECT last_name, 12 * salary + 1000 AS Jaarloon
FROM employees
ORDER BY Jaarloon DESC;
```
