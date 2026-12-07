---
type: error
slug: "so1-erd-foutieve-uniciteit-op-fk"
foutcode: "ERD_ACCIDENTAL_ONE_TO_ONE_CARDINALITY"
titel: "Uniciteit (U) foutief geplaatst op een Foreign Key in een 1:M relatie"
vak: "SO1"
semester: "SEM1"
gerelateerde_begrippen: ["unique-key", "foreign-key", "one-to-many-relatie"]
tags: ["erd", "databanken", "fout"]
---

# ERD_ACCIDENTAL_ONE_TO_ONE_CARDINALITY

### Waarom gebeurt dit?
Studenten zetten soms de `U` (Uniek) tag voor een Foreign Key in een child-tabel (bijvoorbeeld `U FK* GebruikerID` in de tabel `Comment`). Een attribuut met `U` mag in de hele tabel maximaal één keer voorkomen. Hierdoor zou een gebruiker in zijn hele leven slechts 1 comment mogen plaatsen, wat de gewenste 1-op-veel relatie onbedoeld reduceert tot een 1-op-1 relatie.

### Hoe los je het meteen op?
Verwijder de `U`-modifier van foreign keys bij 1:M-relaties. Gebruik `U` uitsluitend voor unieke data zoals een rijksregisternummer, username of e-mailadres.

❌ **Fout:**
```text
Entiteit Comment:
- PK* CommentID
- U FK* GebruikerID  <-- FOUT: Blokkeert meerdere comments per gebruiker!
- U FK* PostID       <-- FOUT: Blokkeert meerdere comments per post!
```

✅ **Goed:**
```text
Entiteit Comment:
- PK* CommentID
- FK* GebruikerID    <-- JUIST: mag meermaals voorkomen
- FK* PostID         <-- JUIST: mag meermaals voorkomen
```
