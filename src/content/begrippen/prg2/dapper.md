---
type: begrip
slug: "dapper"
titel: "Dapper"
beginletter: "D"
vak: "PRG2"
semester: "SEM3"
gerelateerde_vakken: ["DB", "PRG1"]
tags: ["orm", "data-access", "performance"]
---

# Dapper

*Een lichtgewicht Micro-ORM voor .NET dat ADO.NET uitbreidt met snelle extensiemethodes op `IDbConnection`. Het mapt handgeschreven SQL-queries automatisch en efficiënt naar C#-objecten zonder zware overhead.*

### Over de vakken heen
Waar je in **SQL** ruwe queries schrijft en in standaard **C# (ADO.NET / PRG1)** handmatig door een `IDataReader` moet itereren, automatiseert Dapper de transformatie van rijen naar objecten.

### Codevoorbeeld
```csharp
using var connection = new NpgsqlConnection(_connectionString);
var sql = "SELECT id, name, email FROM customers WHERE id = @Id";
var customer = await connection.QueryFirstOrDefaultAsync<Customer>(sql, new { Id = id });
```
