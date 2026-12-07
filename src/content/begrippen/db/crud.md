---
type: begrip
slug: "crud"
titel: "CRUD"
beginletter: "C"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Softwareontwerp", "Programmeren Basis (C#)", "Web Development"]
tags: ["basisconcepten", "architectuur", "dml"]
---

# CRUD

CRUD is een acronym dat staat voor de vier fundamentele bewerkingen die op duurzame gegevens kunnen worden uitgevoerd: Create, Read, Update en Delete. Vrijwel elke zakelijke softwaretoepassing of web-API draait om het implementeren van deze vier acties op een databron. In SQL worden deze acties direct gemapt op `INSERT`, `SELECT`, `UPDATE` en `DELETE`.

### Over de vakken heen
In **Web Development** mappen deze vier operaties op HTTP-methodes in REST-API's: POST (Create), GET (Read), PUT/PATCH (Update) en DELETE (Delete). In **C#** ontwikkel je repositories en services die methodes zoals `Add()`, `GetById()`, `Update()` en `Remove()` bevatten.

### Codevoorbeeld
```sql
-- Create: INSERT INTO klanten VALUES (1, 'Janssens');
-- Read:   SELECT * FROM klanten;
-- Update: UPDATE klanten SET naam = 'Pieters' WHERE id = 1;
-- Delete: DELETE FROM klanten WHERE id = 1;
```
