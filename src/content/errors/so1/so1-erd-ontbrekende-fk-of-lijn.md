---
type: error
slug: "so1-erd-ontbrekende-fk-of-lijn"
foutcode: "ERD_ORPHAN_FK_OR_MISSING_RELATION"
titel: "Relatielijn ontbreekt bij een FK-kolom (of omgekeerd)"
vak: "SO1"
semester: "SEM1"
gerelateerde_begrippen: ["foreign-key", "relaties", "erd"]
tags: ["erd", "examenvalkuil", "syntaxis"]
---

# ERD_ORPHAN_FK_OR_MISSING_RELATION

### Waarom gebeurt dit?
Dit ontstaat door twee veelvoorkomende slordigheden in ERD-oefeningen:
1. In een entiteit wordt wel een Foreign Key gedefinieerd (zoals `FK* PostID`), maar er vertrekt geen fysieke lijn naar de entiteit `Post`.
2. Er wordt wel een relatielijn tussen twee tabellen getekend, maar in de doelentiteit aan de veel-kant ontbreekt het bijhorende FK-attribuut. Hierdoor weet het systeem niet hoe de tabelrijen aan elkaar gekoppeld zijn.

### Hoe los je het meteen op?
Zorg voor een strikte 1-op-1 correspondentie: **overal waar een FK staat, moet een relatielijn vertrekken**, en elke relatielijn moet eindigen in een expliciet FK-attribuut aan de veel-kant.

❌ **Fout:**
```text
[Comment] bevat kolom "FK* post_id", maar er loopt geen getekende lijn naar [Post].
Of: er loopt een lijn tussen [Gebruiker] en [Post], maar [Post] bevat geen kolom "FK* gebruiker_id".
```

✅ **Goed:**
```text
[Post] 1 -------------------------- * [Comment]
                                      - PK* id
                                      - FK* post_id  <-- Lijn én FK aanwezig!
```
