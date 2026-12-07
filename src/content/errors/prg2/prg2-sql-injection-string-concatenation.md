---
type: error
slug: "prg2-sql-injection-string-concatenation"
foutcode: "Veiligheids- en Syntaxisvalkuil: SQL Injection of syntax crash bij quotes"
titel: "Manuele string-concatenatie in plaats van parameters in Dapper"
vak: "PRG2"
semester: "SEM3"
gerelateerde_begrippen: ["dapper", "query-dapper", "postgresql"]
tags: ["beveiliging", "sql-injection", "dapper", "examenvalkuil"]
---

# Veiligheids- en Syntaxisvalkuil: SQL Injection of syntax crash bij quotes

### Waarom gebeurt dit?
Wanneer zoektermen of gebruikersparameters direct via string-interpolatie (`$"SELECT ... WHERE name = '{name}'"`) in een SQL-string worden geplakt, ontstaat een zwaar veiligheidslek (SQL Injection). Bovendien crasht de database zodra een invoer een apostrof bevat (zoals de naam `O'Connor`).

### Hoe los je het meteen op?
Gebruik altijd geparametriseerde queries via Dapper met het `@`-symbool en geef een anoniem object mee met de parameterwaarden.

```csharp
// ❌ FOUT: Kwetsbaar voor SQL-injectie en syntaxisfouten bij speciale tekens
var sql = $"SELECT * FROM customers WHERE email = '{email}'";
var user = await connection.QueryFirstOrDefaultAsync<Customer>(sql);

// ✅ GOED: Veilige parameterbinding via Dapper
var sql = "SELECT * FROM customers WHERE email = @Email";
var user = await connection.QueryFirstOrDefaultAsync<Customer>(sql, new { Email = email });
```
