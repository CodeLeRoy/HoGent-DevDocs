---
type: error
slug: "web3-prisma-p2002-unique-constraint"
foutcode: "PrismaClientKnownRequestError: P2002: Unique constraint failed on the constraint"
titel: "Schending van unieke databankconstraint in Prisma"
vak: "WEB3"
semester: "SEM3"
gerelateerde_begrippen: ["prisma-client", "migraties", "app-error"]
tags: ["prisma", "database", "backend", "exceptions"]
---

# PrismaClientKnownRequestError: P2002: Unique constraint failed on the constraint

### Waarom gebeurt dit?
Deze fout ontstaat wanneer een `create`- of `update`-operatie via Prisma een record probeert op te slaan met een veld dat als `@unique` is gedefinieerd in `schema.prisma` (zoals een e-mailadres of samengestelde reservatie-constraint), terwijl die waarde al in de databank bestaat. Als deze runtime-exceptie niet wordt opgevangen in de service- of controllerlaag, crasht de request en stuurt de server een onveilige 500-status met interne databankgegevens terug.

### Hoe los je het meteen op?
Vang de Prisma-fout gecontroleerd op en vertaal code `P2002` naar een nette, domeingerichte applicatiefout met HTTP-status `409 Conflict`.

```typescript
// ❌ FOUT: Prisma fout lekt als 500 crash naar de gebruiker
export const registerUser = async (data: RegisterInput) => {
  return await prisma.user.create({ data });
};

// ✅ GOED: specifieke P2002 fout vertalen naar 409 Conflict
import { Prisma } from '@prisma/client';

export const registerUser = async (data: RegisterInput) => {
  try {
    return await prisma.user.create({ data });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === 'P2002'
    ) {
      throw new AppError(409, 'Dit e-mailadres is reeds in gebruik', 'EMAIL_ALREADY_EXISTS');
    }
    throw error;
  }
};
```
