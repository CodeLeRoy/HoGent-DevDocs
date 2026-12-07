---
type: begrip
slug: "attribuut"
titel: "Attribuut"
beginletter: "A"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Databanken", "Programmeren Basis 1"]
tags: ["erd", "databanken", "uml"]
---

# Attribuut

Een attribuut is een benoemd gegeven of kenmerk dat informatie over een entiteit (in een ERD) of klasse (in een klassendiagram) beschrijft. In een ERD worden attributen getypeerd op basis van verplichtheid (mandatory `*` of optioneel `o`) en uniekheid (`#` of `U`).

### Over de vakken heen
In **SQL** en relationele databases wordt een attribuut geïmplementeerd als een **kolom** (met constraints zoals `NOT NULL` of `NULL`). In C#-klassen noemt men dit een intern veld (`field`).

### Codevoorbeeld
```sql
-- Cursusvoorbeeld van attributen in tabeldefinitie
CREATE TABLE Boek (
    id INT PRIMARY KEY,
    titel VARCHAR(50) NOT NULL,     -- Mandatory attribuut (*)
    ondertitel VARCHAR(200) NULL    -- Optional attribuut (o)
);
```
