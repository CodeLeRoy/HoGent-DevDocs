---
type: begrip
slug: "insert-into"
titel: "INSERT INTO"
beginletter: "I"
vak: "DB"
semester: "SEM1"
gerelateerde_vakken: ["Softwareontwerp", "Programmeren Basis (C#)"]
tags: ["dml", "crud", "tabellen"]
---

# INSERT INTO

`INSERT INTO` is de DML-instructie waarmee je een of meerdere nieuwe rijen (records) toevoegt aan een tabel. Je specificeert hierbij de tabelnaam, optioneel de specifieke kolommen, en de toe te kennen waarden via het trefwoord `VALUES`. Niet-gespecificeerde kolommen krijgen hun geconfigureerde default-waarde of `NULL` toegewezen.

### Over de vakken heen
In **C#** komt dit overeen met het aanmaken van een nieuwe instantie van een klasse (`new Klant(...)`) en deze via een ORM toevoegen aan een `DbSet` via `_context.Klanten.Add(nieuweKlant)`.

### Codevoorbeeld
```sql
INSERT INTO producten (naam, prijs, voorraad)
VALUES ('Laptop', 899.99, 10);
```
