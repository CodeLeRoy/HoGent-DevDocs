---
type: begrip
slug: "ef-core-migrations"
titel: "EF Core Migrations"
beginletter: "E"
vak: "PRG2"
semester: "SEM3"
gerelateerde_vakken: ["SQL", "Git"]
tags: ["ef-core", "code-first", "cli"]
---

# EF Core Migrations

*Een set gereedschappen binnen EF Core om incrementele schemawijzigingen in je C#-modellen bij te houden en toe te passen op de database. Hiermee evolueert de databasestructuur automatisch mee met de broncode via de Code-First benadering.*

### Over de vakken heen
Werkt analoog aan versiebeheer met **Git**: elke migratie is een 'commit' van je databaseschema waarmee je gestructureerd vooruit (en achteruit) kan navigeren in databasestructuren.

### Codevoorbeeld
```bash
# Nieuwe migratie aanmaken op basis van modelwijzigingen
dotnet ef migrations add AddCustomerLoyaltyPoints

# Migratie uitvoeren naar de PostgreSQL database
dotnet ef database update
```
