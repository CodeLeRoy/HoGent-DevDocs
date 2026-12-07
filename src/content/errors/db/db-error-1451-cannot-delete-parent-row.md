---
type: error
slug: "db-error-1451-cannot-delete-parent-row"
foutcode: "ERROR 1451 (23000): Cannot delete or update a parent row: a foreign key constraint fails"
titel: "Referentiële integriteit schending bij DELETE of UPDATE"
vak: "DB"
semester: "SEM1"
gerelateerde_begrippen: ["foreign-key", "primary-key", "delete"]
tags: ["constraints", "integriteit", "foreign-key"]
---

# ERROR 1451 (23000): Cannot delete or update a parent row: a foreign key constraint fails

### Waarom gebeurt dit?
Je probeert een rij te verwijderen of de primaire sleutel ervan te wijzigen in een bovenliggende tabel (parent table), terwijl er in een kindtabel (child table) nog records bestaan met een vreemde sleutel (`FOREIGN KEY`) die naar deze rij verwijzen. Het RDBMS blokkeert dit om zwevende/ongeldige verwijzingen ("orphaned records") te voorkomen.

### Hoe los je het meteen op?
Verwijder eerst de gerelateerde records uit de kindtabel, of pas de foreign key-definitie aan met `ON DELETE CASCADE`.

```sql
-- ❌ Fout: auteur 1 kan niet gewist worden zolang er boeken van auteur 1 bestaan
DELETE FROM auteurs WHERE id = 1;

-- ✅ Goed: wis eerst de afhankelijke records in de kindtabel
DELETE FROM boeken WHERE auteur_id = 1;
DELETE FROM auteurs WHERE id = 1;
```
