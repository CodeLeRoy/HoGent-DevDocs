---
type: begrip
slug: "idb-connection"
titel: "IDbConnection"
beginletter: "I"
vak: "PRG2"
semester: "SEM3"
gerelateerde_vakken: ["PRG1", "DB"]
tags: ["ado.net", "dapper", "database"]
---

# IDbConnection

*De standaard ADO.NET interface die een open verbinding met een relationele database vertegenwoordigt. Zowel Dapper als Entity Framework bouwen hierop om SQL-commando's uit te voeren over specifieke database-drivers (zoals `NpgsqlConnection`).*

### Over de vakken heen
In **SQL** werk je rechtstreeks op de dataserver. In **C#** is `IDbConnection` de abstractielaag die toelaat om database-agnostische code te schrijven voor PostgreSQL, SQL Server of SQLite.

### Codevoorbeeld
```csharp
using System.Data;
using Npgsql;

IDbConnection connection = new NpgsqlConnection(connectionString);
connection.Open();
// Dapper extensiemethodes aanroepen op connection
```
