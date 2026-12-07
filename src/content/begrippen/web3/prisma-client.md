---
type: begrip
slug: "prisma-client"
titel: "Prisma Client"
beginletter: "P"
vak: "WEB3"
semester: "SEM3"
gerelateerde_vakken: ["Databanken", "C# (Entity Framework)", "SQL"]
tags: ["prisma", "orm", "database", "crud", "typescript"]
---

# Prisma Client

Prisma Client is een automatisch gegenereerde, type-veilige query-builder die speciaal op maat van jouw datamodel (`schema.prisma`) wordt gebouwd. Het vervangt handgeschreven SQL-queries door TypeScript-functies (`findMany`, `create`, `update`, `delete`) waarbij autocomplete en compilercontroles runtime-fouten voorkomen. Prisma Client maakt gebruik van een interne connection pool en dient als singleton instantie binnen de backend te worden gedeeld.

### Over de vakken heen
In **C#** is Prisma Client het directe equivalent van de `DbContext` in **Entity Framework Core (EF Core)**. In plaats van SQL-strings te schrijven (zoals in **Databanken**), gebruik je methodes die automatisch geparametriseerde SQL genereren tegen SQL-injecties.

### Codevoorbeeld
```typescript
import { PrismaClient } from '@prisma/client';
export const prisma = new PrismaClient();

// Type-veilige query met relatie-filtering
export const getActiveMovies = async () => {
  return await prisma.movie.findMany({
    where: { status: 'actief' },
    select: {
      id: true,
      title: true,
      screenings: { select: { startTime: true } },
    },
  });
};
```
