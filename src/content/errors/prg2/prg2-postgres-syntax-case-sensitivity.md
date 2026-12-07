---
type: error
slug: "prg2-postgres-syntax-case-sensitivity"
foutcode: "Npgsql.PostgresException (0x80004005): 42P01: relation \"Customers\" does not exist"
titel: "PostgreSQL tabel- of kolomnaam niet gevonden door case-sensitivity"
vak: "PRG2"
semester: "SEM3"
gerelateerde_begrippen: ["postgresql", "npgsql", "dapper"]
tags: ["sql", "dapper", "case-sensitive", "database"]
---

# Npgsql.PostgresException (0x80004005): 42P01: relation "Customers" does not exist

### Waarom gebeurt dit?
PostgreSQL converteert alle identifiers in SQL-statements automatisch naar kleine letters (`lowercase`), tenzij ze expliciet tussen dubbele aanhalingstekens (`"..."`) staan. Als een ontwikkelaar in Dapper een query schrijft met `SELECT * FROM Customers` terwijl de tabel in PostgreSQL `customers` heet (of met hoofdletters werd aangemaakt tussen quotes), herkent de database de tabel niet.

### Hoe los je het meteen op?
Gebruik in PostgreSQL altijd consequente `snake_case` of kleine letters voor alle tabellen en kolommen, zowel bij DDL-scripts als in de handgeschreven Dapper-queries.

```csharp
// ❌ FOUT: Hoofdletters zonder quotes of mismatch met kleine letters in PostgreSQL
var sql = "SELECT CustomerId, FirstName FROM Customers WHERE CustomerId = @Id";

// ✅ GOED: Gebruik kleine letters / snake_case conform PostgreSQL-conventies
var sql = "SELECT id AS Id, first_name AS FirstName FROM customers WHERE id = @Id";
var customer = await connection.QueryFirstOrDefaultAsync<Customer>(sql, new { Id = id });
```
