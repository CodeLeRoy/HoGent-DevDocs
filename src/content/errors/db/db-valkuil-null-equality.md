---
type: error
slug: "db-valkuil-null-equality"
foutcode: "EXAMENVALKUIL: Lege resultatenset bij vergelijken met NULL via '='"
titel: "Logische fout: '= NULL' in plaats van 'IS NULL'"
vak: "DB"
semester: "SEM1"
gerelateerde_begrippen: ["null", "where"]
tags: ["null", "logica", "examenvalkuil"]
---

# EXAMENVALKUIL: Lege resultatenset bij vergelijken met NULL via '='

### Waarom gebeurt dit?
`NULL` representeert de afwezigheid van een waarde of een onbekende waarde. In SQL resulteert elke wiskundige of logische vergelijking met `NULL` (zoals `= NULL` of `!= NULL`) in `UNKNOWN` (drie-waardige logica). Hierdoor matcht geen enkele rij en blijft je resultatenlijst leeg zonder dat MySQL een foutmelding geeft.

### Hoe los je het meteen op?
Gebruik uitsluitend de specifieke operatoren **`IS NULL`** of **`IS NOT NULL`** om te controleren op ontbrekende data.

```sql
-- ❌ Fout (logische bug): levert altijd 0 rijen op
SELECT last_name, commission_pct
FROM employees
WHERE commission_pct = NULL;

-- ✅ Goed: gebruik IS NULL
SELECT last_name, commission_pct
FROM employees
WHERE commission_pct IS NULL;
```
