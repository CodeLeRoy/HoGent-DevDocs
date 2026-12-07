---
type: begrip
slug: "primary-key"
titel: "Primary Key (PK / #)"
beginletter: "P"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Softwareontwerp", "Programmeren Basis (C#)", "SO1", "Databanken"]
tags: ["sleutels", "integriteit", "ddl", "erd", "databanken"]
---

# Primary Key (PK / #)

Een primaire sleutel (Primary Key) is een attribuut of combinatie van attributen (kolommen) die elke rij in een databanktabel uniek en eenduidig identificeert. Een primaire sleutel is inherent altijd `UNIQUE` en `NOT NULL`, mag principieel niet wijzigen in de tijd, en een tabel kan maximaal één primaire sleutel bevatten. In ERD's (**SO1**) wordt een Primary Key aangeduid met `PK*` of `#`.

### Over de vakken heen
* **Softwareontwerp (SO1 / ERD):** Identificeert de entiteit uniek in het domein- en datamodel (`PK*` of `#`). Bij tussentabellen vormt de combinatie van twee Foreign Keys vaak een samengestelde Primary Key, of wordt een kunstmatige sleutel (*technical/surrogate key*) gebruikt.
* **SQL (DB):** De database-engine maakt automatisch een clustered index aan op de Primary Key om rijen razendsnel op te zoeken.
* **C# (Entity Framework):** In C# Entity Framework decoreer je de id-eigenschap met het attribuut `[Key]` (of volgt deze automatisch de naamgevingsconventie `Id` / `<Klasse>Id`).

### Codevoorbeeld
```sql
CREATE TABLE categorie (
    id INT PRIMARY KEY,
    label VARCHAR(30) NOT NULL
);

CREATE TABLE Klant (
    id INT NOT NULL PRIMARY KEY, -- Unieke identifier (PK* / #)
    naam VARCHAR(50) NOT NULL
);
```
