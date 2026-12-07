---
type: begrip
slug: "scaffolding"
titel: "Scaffolding (EF Core Reverse Engineering)"
beginletter: "S"
vak: "PRG2"
semester: "SEM3"
gerelateerde_vakken: ["DB", "PRG1"]
tags: ["ef-core", "database-first", "cli"]
---

# Scaffolding (EF Core Reverse Engineering)

*Het geautomatiseerd genereren van `DbContext`- en entiteitsklassen in C# op basis van een bestaand databaseschema (Database-First) via de EF Core Command Line Interface.*

### Over de vakken heen
Wanneer een database al ontworpen is met **SQL-DDL scripts** of migraties, vermijdt scaffolding het foutgevoelige en tijdrovende handmatige overtypen van tabellen naar C#-klassen.

### Codevoorbeeld
```bash
dotnet ef dbcontext scaffold \
  "Host=localhost;Database=storedb;Username=postgres;Password=secret" \
  Npgsql.EntityFrameworkCore.PostgreSQL \
  --output-dir Models \
  --context StoreDbContext
```
