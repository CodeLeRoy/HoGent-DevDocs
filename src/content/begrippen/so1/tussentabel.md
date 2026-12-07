---
type: begrip
slug: "tussentabel"
titel: "Tussentabel (Junction Table / Associatieve Entiteit)"
beginletter: "T"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Databanken"]
tags: ["erd", "databanken", "relaties"]
---

# Tussentabel

Een tussentabel (of koppeltabel) is een database-entiteit die wordt gecreëerd om een veel-op-veel relatie tussen twee hoofdtabellen technisch op te splitsen in twee 1-op-veel relaties. De tabel bevat minstens de Foreign Keys van beide verbonden tabellen, die samen een samengestelde Primary Key vormen of worden aangevuld met een kunstmatige sleutel (technical key).

### Over de vakken heen
In het vak **Databanken** leer je dat een tussentabel vaak ook eigen attributen kan bevatten die specifiek bij de transactie horen (zoals `inschrijvingsdatum` of behaalde `punten` in de koppeltabel `Student_Vak`).

### Codevoorbeeld
```sql
CREATE TABLE Student_Vak (
    FK_Student INT NOT NULL REFERENCES Student(ID),
    FK_Vak INT NOT NULL REFERENCES Vak(ID),
    inschrijvingsdatum DATE NOT NULL,
    punten INT NULL, -- Optioneel zolang examen niet heeft plaatsgevonden
    PRIMARY KEY (FK_Student, FK_Vak)
);
```
