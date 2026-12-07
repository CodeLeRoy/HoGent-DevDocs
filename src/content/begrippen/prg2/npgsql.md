---
type: begrip
slug: "npgsql"
titel: "Npgsql"
beginletter: "N"
vak: "PRG2"
semester: "SEM3"
gerelateerde_vakken: ["DB", "PRG1"]
tags: ["postgresql", "database-driver", "data-access"]
---

# Npgsql

*De open-source ADO.NET data provider voor PostgreSQL in .NET-applicaties. Het verzorgt de onderliggende netwerkcommunicatie tussen C#-code en de PostgreSQL-database.*

### Over de vakken heen
Net zoals `Microsoft.Data.SqlClient` dient voor Microsoft SQL Server in **SQL / PRG1**, is `Npgsql` de specifieke connectiebibliotheek voor PostgreSQL binnen **PRG2**.

### Codevoorbeeld
```csharp
// In appsettings.json:
// "ConnectionStrings": { "StoreDb": "Host=localhost;Database=storedb;Username=postgres;Password=secret" }

using Npgsql;
await using var conn = new NpgsqlConnection(connectionString);
await conn.OpenAsync();
```
