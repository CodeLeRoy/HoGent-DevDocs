---
type: begrip
slug: "use"
titel: "USE"
beginletter: "U"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Digitale Werkomgeving"]
tags: ["beheer", "schema", "mysql-shell"]
---

# USE

`USE` is een SQL-statement waarmee je de actieve databank (het huidige schema) instelt voor de lopende sessie. Alle daaropvolgende queries die geen expliciete databankprefix bevatten (zoals `db.tabel`), worden automatisch uitgevoerd tegen de via `USE` geselecteerde databank.

### Over de vakken heen
Dit is conceptueel vergelijkbaar met het commando `cd` (change directory) in het bestandssysteem of PowerShell binnen **Digitale Werkomgeving**, waarmee je naar een specifieke werkmap navigeert.

### Codevoorbeeld
```sql
USE db_foundations;
SELECT * FROM employees;
```
