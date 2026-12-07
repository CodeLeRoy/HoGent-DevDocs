---
type: begrip
slug: "acid-principes"
titel: "ACID-principes"
beginletter: "A"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Softwareontwerp", "Programmeren Gevorderd (C#)"]
tags: ["transacties", "integriteit", "architectuur"]
---

# ACID-principes

De ACID-principes vormen een viertal eigenschappen (Atomicity, Consistency, Isolation en Durability) die garanderen dat databanktransacties betrouwbaar en foutloos worden verwerkt. Hierdoor blijft de databank te allen tijde in een geldige toestand, zelfs bij systeemcrashes of gelijktijdige bewerkingen door meerdere gebruikers. Binnen MySQL worden deze eigenschappen ondersteund door de InnoDB-opslagengine.

### Over de vakken heen
In **Softwareontwerp** leer je hoe bedrijfsprocessen consistent moeten blijven (bijvoorbeeld bij een bankoverschrijving waarbij geld niet mag verdwijnen). In **C#** gebruik je later `TransactionScope` om meerdere database-operaties vanuit je code als één ondeelbare eenheid uit te voeren.

### Codevoorbeeld
```sql
START TRANSACTION;
UPDATE rekeningen SET saldo = saldo - 100 WHERE id = 1;
UPDATE rekeningen SET saldo = saldo + 100 WHERE id = 2;
COMMIT;
```
