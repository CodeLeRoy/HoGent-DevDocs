---
type: begrip
slug: "rollback"
titel: "ROLLBACK"
beginletter: "R"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Git", "Programmeren Gevorderd (C#)"]
tags: ["transacties", "acid", "herstel"]
---

# ROLLBACK

`ROLLBACK` is het SQL-statement waarmee alle niet-gecommitte wijzigingen binnen de huidige actieve transactie ongedaan worden gemaakt. Hierdoor keert de databank terug naar de toestand waarin deze zich bevond vóór het starten van de transactie. Het wordt typisch aangeroepen wanneer er tijdens een serie updates een fout of uitzondering optreedt.

### Over de vakken heen
In **C#** gebruik je een `try-catch`-blok rondom databasebewerkingen: in het `catch`-blok roep je `transaction.Rollback()` aan om eventuele half uitgevoerde mutaties direct terug te draaien.

### Codevoorbeeld
```sql
START TRANSACTION;
UPDATE producten SET voorraad = voorraad - 5 WHERE id = 12;
-- Bij een fout herstellen we de toestand:
ROLLBACK;
```
