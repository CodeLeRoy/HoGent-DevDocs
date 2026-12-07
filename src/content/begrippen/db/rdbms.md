---
type: begrip
slug: "rdbms"
titel: "RDBMS"
beginletter: "R"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Softwareontwerp", "Programmeren Gevorderd (C#)"]
tags: ["architectuur", "basisconcepten", "beheer"]
---

# RDBMS

Een RDBMS (Relational Database Management System) is een softwarepakket dat ontworpen is om gegevens te beheren op basis van het relationele model. Het bewaakt de gegevensintegriteit, ondersteunt de querytaal SQL en voorkomt inconsistentie en redundantie door tabellen via sleutels aan elkaar te relateren. Voorbeelden uit de cursus zijn MySQL, Microsoft SQL Server en PostgreSQL.

### Over de vakken heen
In **Softwareontwerp** vormt het RDBMS de relationele persistentielaag van je applicatiearchitectuur, in tegenstelling tot NoSQL-databanken (zoals MongoDB) of bestandsopslag (CSV/JSON).

### Codevoorbeeld
```sql
-- Verbinding maken en schema activeren binnen het RDBMS:
USE db_foundations;
SHOW TABLES;
```
