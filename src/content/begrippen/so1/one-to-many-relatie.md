---
type: begrip
slug: "one-to-many-relatie"
titel: "One-to-Many Relatie (1:M)"
beginletter: "O"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Databanken"]
tags: ["erd", "databanken", "relaties"]
---

# One-to-Many Relatie

Een one-to-many-relatie is het meest voorkomende relatietype in relationele databanken, waarbij één record in tabel A gekoppeld kan zijn aan meerdere records in tabel B, terwijl een record in tabel B slechts naar exact één record in tabel A verwijst.

### Over de vakken heen
In **SQL** wordt een 1:M-relatie gerealiseerd door de Primary Key van de "één"-tabel als Foreign Key op te nemen in de tabel aan de "veel"-kant (nooit omgekeerd en nooit in beide richtingen).

### Codevoorbeeld
```sql
-- 1 Auteur heeft meerdere Boeken (Auteur 1 ----- * Boek)
-- De FK 'auteur_id' komt verplicht aan de veel-kant (Boek)
ALTER TABLE Boek ADD CONSTRAINT FK_Boek_Auteur 
FOREIGN KEY (auteur_id) REFERENCES Auteur(id);
```
