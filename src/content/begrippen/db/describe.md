---
type: begrip
slug: "describe"
titel: "DESCRIBE"
beginletter: "D"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Softwareontwerp"]
tags: ["inspectie", "metadata", "schema"]
---

# DESCRIBE

`DESCRIBE` (of afgekort `DESC`) is een SQL-statement waarmee je de metagegevens en kolomdefinities van een specifieke tabel inspecteert. De uitvoer toont een gestructureerd overzicht met alle kolomnamen, datatypes, of `NULL` is toegestaan, primaire sleutels en default-waarden. Het commando is functioneel identiek aan `SHOW COLUMNS FROM <tabel>`.

### Over de vakken heen
In **C#** kan je met Reflection de properties en types van een klasse opvragen tijdens runtime. `DESCRIBE` doet hetzelfde voor de fysieke tabeldefinitie in een relationele databank.

### Codevoorbeeld
```sql
DESCRIBE employees;
-- of verkort:
DESC boeken;
```
