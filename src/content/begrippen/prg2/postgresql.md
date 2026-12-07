---
type: begrip
slug: "postgresql"
titel: "PostgreSQL"
beginletter: "P"
vak: "PRG2"
semester: "SEM3"
gerelateerde_vakken: ["SQL"]
tags: ["relationeel", "database", "sql"]
---

# PostgreSQL

*Een geavanceerd open-source relationeel databasebeheersysteem (RDBMS) dat sterke dataintegriteit, transacties (ACID) en SQL-standaarden ondersteunt. In PRG2 dient het als primaire relationele opslaglaag.*

### Over de vakken heen
Bouwt voort op het vak **Databases / SQL**: concepten als primaire sleutels, foreign keys, indexen en genormaliseerde tabellen worden hier praktisch ingezet via Docker en C#.

### Codevoorbeeld
```sql
CREATE TABLE customers (
    id SERIAL PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL
);
```
