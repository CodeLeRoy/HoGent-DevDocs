---
type: begrip
slug: "create-table"
titel: "CREATE TABLE"
beginletter: "C"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Softwareontwerp", "Programmeren Basis (C#)"]
tags: ["ddl", "tabellen", "schema"]
---

# CREATE TABLE

`CREATE TABLE` is het fundamentele DDL-statement waarmee een nieuwe tabel met een gedefinieerde lijst van kolommen, datatypes en constraints wordt aangemaakt in het actieve schema. Hiermee leg je de fysieke structuur en relationele regels vast waaraan alle rijen moeten voldoen. Het kan ook worden gecombineerd met een query (`CREATE TABLE ... AS SELECT`) om een kopie van een tabel mét inhoud te maken.

### Over de vakken heen
In **Softwareontwerp** zet je een klasse uit je klassendiagram of een entiteit uit een ERD om naar een relationele tabel via dit commando. In **C#** komt dit overeen met het uitschrijven van een `class` met eigenschappen en datatypes.

### Codevoorbeeld
```sql
CREATE TABLE auteurs (
    id INT PRIMARY KEY AUTO_INCREMENT,
    naam VARCHAR(50) NOT NULL,
    geboortedatum DATE
);
```
