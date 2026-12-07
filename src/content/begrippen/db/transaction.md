---
type: begrip
slug: "transaction"
titel: "Transaction (Transactie)"
beginletter: "T"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Softwareontwerp", "Programmeren Gevorderd (C#)"]
tags: ["transacties", "acid", "integriteit"]
---

# Transaction (Transactie)

Een transactie is een logische eenheid van één of meerdere SQL-operaties die gezamenlijk slagen of falen volgens het 'alles-of-niets'-principe (atomiciteit). Zolang een transactie actief is, blijven wijzigingen geïsoleerd van andere gebruikers totdat deze expliciet wordt bevestigd met `COMMIT` of geannuleerd met `ROLLBACK`. In MySQL vereisen transacties een transactionele engine zoals InnoDB.

### Over de vakken heen
In **Softwareontwerp** en backend-ontwikkeling garanderen transacties dat kritieke bedrijfsprocessen (zoals bestellingen plaatsen en voorraad afboeken) nooit in een half voltooide, corrupte toestand achterblijven.

### Codevoorbeeld
```sql
START TRANSACTION;
INSERT INTO bestellingen (klant_id, datum) VALUES (10, NOW());
UPDATE stock SET aantal = aantal - 1 WHERE product_id = 45;
COMMIT;
```
