---
type: begrip
slug: "truncate-table"
titel: "TRUNCATE TABLE"
beginletter: "T"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Softwareontwerp"]
tags: ["ddl", "tabellen", "beheer"]
---

# TRUNCATE TABLE

`TRUNCATE TABLE` is een DDL-statement waarmee alle rijen uit een tabel in één snelle bewerking definitief worden verwijderd. In tegenstelling tot `DELETE FROM <table>` verwijdert `TRUNCATE` de gegevens door de onderliggende datablokken opnieuw te initialiseren, waardoor auto-increment tellers worden gereset naar hun beginwaarde. Omdat het een DDL-statement is, kan het in MySQL niet ongedaan worden gemaakt via `ROLLBACK`.

### Over de vakken heen
In **Softwareontwerp** en bij unit-testing gebruik je `TRUNCATE` om testdatabases tussen testruns snel leeg te maken en te resetten naar een schone beginstand.

### Codevoorbeeld
```sql
TRUNCATE TABLE logboek;
```
