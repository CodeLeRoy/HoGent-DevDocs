---
type: begrip
slug: "datatypes"
titel: "Datatypes"
beginletter: "D"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis (C#)", "Frontend Web"]
tags: ["ddl", "basisconcepten", "tabellen"]
---

# Datatypes

Een datatype bepaalt welk soort gegevens (geheel getal, kommagetal, tekst, datum) in een specifieke tabelkolom mag worden opgeslagen. Alle waarden binnen dezelfde kolom moeten verplicht van hetzelfde datatype zijn om typeveiligheid en efficiënte opslag te garanderen. MySQL kent onder meer types zoals `INT`, `DECIMAL(p,s)`, `VARCHAR(n)` en `DATETIME`.

### Over de vakken heen
In **C#** mappen deze datatypes rechtstreeks: `INT` wordt `int`, `DECIMAL` wordt `decimal`, `VARCHAR` wordt `string`, en `DATETIME` wordt `DateTime`. In **TypeScript** vertaal je numerieke SQL-types naar `number` en datum-/teksttypes naar `string` of `Date`.

### Codevoorbeeld
```sql
CREATE TABLE producten (
    id INT,
    naam VARCHAR(20),
    prijs DECIMAL(5,2),
    voorraad DECIMAL(4,0),
    created_on DATETIME
);
```
