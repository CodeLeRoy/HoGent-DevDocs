---
type: begrip
slug: "dbcontext"
titel: "DbContext"
beginletter: "D"
vak: "PRG2"
semester: "SEM3"
gerelateerde_vakken: ["SQL", "C#", "UML/ERD"]
tags: ["ef-core", "orm", "database"]
---

# DbContext

*De centrale klasse binnen Entity Framework Core die de sessie met de database vertegenwoordigt. Het beheert databaseconnecties, houdt wijzigingen aan entiteiten bij (change tracking) en mapt C#-objecten naar tabellen via `` `DbSet<T>` ``.*

### Over de vakken heen
In een **ERD** modelleer je entiteiten en relaties; in EF Core vertaalt `DbContext` dit complete schema naar C#-code en genereert het automatisch de bijbehorende SQL-commando's.

### Codevoorbeeld
```csharp
public class StoreDbContext : DbContext
{
    public StoreDbContext(DbContextOptions<StoreDbContext> options) : base(options) { }

    public DbSet<Customer> Customers => Set<Customer>();
    public DbSet<Order> Orders => Set<Order>();
}
```
