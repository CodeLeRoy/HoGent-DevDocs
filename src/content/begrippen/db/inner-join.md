---
type: begrip
slug: "inner-join"
titel: "Inner Join"
beginletter: "I"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Softwareontwerp", "Programmeren Gevorderd (C#)"]
tags: ["joins", "relaties", "select"]
---

# Inner Join

Een `INNER JOIN` (of kortweg `JOIN`) combineert rijen uit twee verschillende tabellen op basis van een overeenkomstige koppelvoorwaarde (`ON`). Alleen de records die in beide tabellen aan de voorwaarde voldoen, worden opgenomen in het eindresultaat. Rijen uit tabel A zonder overeenkomst in tabel B (en omgekeerd) vallen af.

### Over de vakken heen
In **C#** (LINQ) gebruik je hiervoor de `.Join()`-operator om twee collecties op basis van overeenkomstige identifiers met elkaar te verbinden tot een nieuw anoniem type of object.

### Codevoorbeeld
```sql
SELECT b.titel, a.naam AS auteur
FROM boeken b
INNER JOIN auteurs a ON b.auteur_id = a.id;
```
