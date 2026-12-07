---
type: begrip
slug: "commit"
titel: "COMMIT"
beginletter: "C"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Git", "Programmeren Gevorderd (C#)"]
tags: ["transacties", "acid", "dml"]
---

# COMMIT

`COMMIT` is de SQL-instructie waarmee alle wijzigingen van de huidige transactie definitief en permanent worden opgeslagen in de databank. Pas na het uitvoeren van een `COMMIT` worden de wijzigingen zichtbaar voor andere gelijktijdige sessies (isolatie). Na een succesvolle commit is het niet meer mogelijk om de transactie ongedaan te maken via `ROLLBACK`.

### Over de vakken heen
In **Git** gebruik je `git commit` om lokale bestandswijzigingen definitief vast te leggen in de repository-geschiedenis. Het concept van het "bevriezen" van een groep wijzigingen is conceptueel identiek.

### Codevoorbeeld
```sql
START TRANSACTION;
UPDATE producten SET voorraad = voorraad - 1 WHERE id = 101;
COMMIT;
```
