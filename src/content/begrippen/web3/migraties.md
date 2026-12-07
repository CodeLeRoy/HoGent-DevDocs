---
type: begrip
slug: "migraties"
titel: "Migraties (Prisma Migrate)"
beginletter: "M"
vak: "WEB3"
semester: "SEM3"
gerelateerde_vakken: ["Databanken", "C# (Entity Framework)", "Git"]
tags: ["prisma", "databanken", "sql", "orm"]
---

# Migraties (Prisma Migrate)

Een migratie is een versionerend SQL-script dat wijzigingen in het datamodel (`schema.prisma`) reproduceerbaar toepast op een relationele databank. Met het commando `prisma migrate dev` vergelijkt de Prisma CLI het huidige schema met eerdere migraties, genereert het de nodige SQL-instructies (zoals `CREATE TABLE` of `ALTER TABLE`) en voert deze direct uit. Hierdoor behouden alle teamleden en productie-omgevingen exact dezelfde databankstructuur.

### Over de vakken heen
In **C# / Entity Framework Core** doe je dit via `Add-Migration` en `Update-Database`. In **Databanken / SQL** schreef je handmatig DDL-scripts (`CREATE TABLE`). Prisma Migrate automatiseert het genereren van deze SQL-scripts op basis van een declaratief model.

### Codevoorbeeld
```bash
# Terminal commando om een migratie aan te maken en uit te voeren
yarn prisma migrate dev --name create_users_and_events
```
