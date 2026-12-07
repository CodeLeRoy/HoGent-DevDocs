---
type: begrip
slug: "not-null-constraint"
titel: "NOT NULL-constraint"
beginletter: "N"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Softwareontwerp", "Programmeren Basis (C#)"]
tags: ["constraints", "integriteit", "ddl"]
---

# NOT NULL-constraint

De `NOT NULL`-constraint is een integriteitsregel die afdwingt dat een specifieke kolom altijd een geldige waarde moet bevatten en nooit leeg (`NULL`) mag blijven. Pogingen om via een `INSERT` of `UPDATE` een `NULL`-waarde toe te kennen, worden door het databanksysteem geweigerd. In tegenstelling tot andere constraints kan `NOT NULL` uitsluitend op kolomniveau worden gedefinieerd.

### Over de vakken heen
In **C#** linkt dit aan het type-systeem: een `NOT NULL` kolom vertaalt zich naar een niet-nullable type (zoals `int` of `string` met C# nullable reference types ingeschakeld). Een veld zonder deze constraint wordt een nullable type (`int?` of `string?`).

### Codevoorbeeld
```sql
CREATE TABLE klanten (
    id INT PRIMARY KEY,
    naam VARCHAR(50) NOT NULL,
    woonplaats VARCHAR(50) NULL
);
```
