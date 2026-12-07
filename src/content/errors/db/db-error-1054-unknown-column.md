---
type: error
slug: "db-error-1054-unknown-column"
foutcode: "ERROR 1054 (42S22): Unknown column in 'field list'"
titel: "Onbekende kolomnaam of ontbrekende tabelkwalificatie"
vak: "DB"
semester: "SEM1"
gerelateerde_begrippen: ["select", "describe"]
tags: ["field-list", "typfout", "inspectie"]
---

# ERROR 1054 (42S22): Unknown column in 'field list'

### Waarom gebeurt dit?
Je vraagt een kolom op die niet bestaat in de betreffende tabel (meestal een typfout zoals `author_id` i.p.v. `auteur_id`), of je gebruikt een kolomalias in de `WHERE`-clausule waar aliassen nog niet beschikbaar zijn.

### Hoe los je het meteen op?
Controleer de exacte tabelstructuur met `DESCRIBE <tabel>;` of gebruik autocompletion via de **TAB-toets**. Herhaal berekeningen in de `WHERE`-clausule in plaats van de alias te gebruiken.

```sql
-- ❌ Fout: author_id bestaat niet in de Nederlandstalige tabel 'boeken'
SELECT id, author_id, cat_id FROM boeken;

-- ✅ Goed: controleer met DESCRIBE en gebruik de juiste kolomnaam
DESCRIBE boeken;
SELECT id, auteur_id, cat_id FROM boeken;
```
