---
type: begrip
slug: "query-dapper"
titel: "Query<T> (Dapper)"
beginletter: "Q"
vak: "PRG2"
semester: "SEM3"
gerelateerde_vakken: ["DB", "PRG1"]
tags: ["dapper", "data-access", "generics"]
---

# `Query<T>` (Dapper)

*Een generieke extensiemethode van Dapper op de `IDbConnection` interface die een SQL-query uitvoert en de resultaten automatisch mapt naar een collectie van C#-objecten (`` `IEnumerable<T>` ``).*

### Over de vakken heen
Vervangt handmatige loops over `SqlDataReader` in traditioneel **C# / ADO.NET** en zorgt voor veilige binding van geparametriseerde queries tegen SQL-injectie.

### Codevoorbeeld
```csharp
var sql = "SELECT * FROM orders WHERE customer_id = @CustomerId";
IEnumerable<Order> orders = await connection.QueryAsync<Order>(sql, new { CustomerId = 42 });
```
