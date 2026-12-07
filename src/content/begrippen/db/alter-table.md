---
type: begrip
slug: "alter-table"
titel: "ALTER TABLE"
beginletter: "A"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Softwareontwerp", "Git"]
tags: ["ddl", "tabellen", "beheer"]
---

# ALTER TABLE

`ALTER TABLE` is een DDL-statement (Data Definition Language) waarmee je de structuur van een reeds bestaande tabel kunt wijzigen zonder data te verliezen. Hiermee kun je kolommen of constraints toevoegen (`ADD`), aanpassen (`MODIFY`) of verwijderen (`DROP`). Het uitvoeren van een `ALTER TABLE` triggert in MySQL automatisch een impliciete commit van openstaande transacties.

### Over de vakken heen
In **Softwareontwerp** gebruik je dit wanneer een domeinmodel evolueert en een entiteit een extra attribuut krijgt. In latere semesters met Entity Framework (C#) worden deze statements automatisch gegenereerd via database-migraties (`Add-Migration`).

### Codevoorbeeld
```sql
ALTER TABLE autos 
ADD (kmprijs DECIMAL(5,4) DEFAULT (huurprijs / 100));

ALTER TABLE autos 
MODIFY kmprijs DECIMAL(5,2) NOT NULL;
```
