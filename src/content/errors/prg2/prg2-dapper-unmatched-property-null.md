---
type: error
slug: "prg2-dapper-unmatched-property-null"
foutcode: "Silent Bug: Properties blijven null / default (geen mapping in Dapper)"
titel: "Dapper mapt SQL-kolommen niet naar C#-properties"
vak: "PRG2"
semester: "SEM3"
gerelateerde_begrippen: ["dapper", "query-dapper", "dto-data-transfer-object"]
tags: ["dapper", "mapping", "sql", "silent-failure"]
---

# Silent Bug: Properties blijven null / default (geen mapping in Dapper)

### Waarom gebeurt dit?
Dapper mapt de kolomnamen van het SQL-resultaatset automatisch op de property-namen van het C#-object. Wanneer de databasekolom `first_name` heet en de C#-property `FirstName`, kan Dapper deze zonder expliciet alias (`AS`) niet aan elkaar koppelen. Dit veroorzaakt geen runtime-crash, maar de property krijgt geruisloos de waarde `null` of `0`.

### Hoe los je het meteen op?
Geef in de `SELECT`-clausule van je SQL-query een alias (`AS`) mee dat exact overeenkomt met de C#-property, of configureer Dapper's `DefaultTypeMap.MatchNamesWithUnderscores = true;`.

```csharp
// ❌ FOUT: 'first_name' matcht niet met 'FirstName', waardoor FirstName leeg blijft
var sql = "SELECT id, first_name, email FROM customers";
var result = await connection.QueryAsync<Customer>(sql);

// ✅ GOED: Gebruik een alias om naar de PascalCase property te mappen
var sql = "SELECT id AS Id, first_name AS FirstName, email AS Email FROM customers";
var result = await connection.QueryAsync<Customer>(sql);
```
