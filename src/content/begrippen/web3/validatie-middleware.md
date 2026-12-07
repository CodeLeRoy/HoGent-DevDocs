---
type: begrip
slug: "validatie-middleware"
titel: "Validatiemiddleware"
beginletter: "V"
vak: "WEB3"
semester: "SEM3"
gerelateerde_vakken: ["C#", "Web Services", "Security"]
tags: ["express", "validatie", "beveiliging", "backend"]
---

# Validatiemiddleware

Validatiemiddleware is backend-software in Express die binnenkomende payloads (`req.body`, `req.params`, `req.query`) valideert en sanitair maakt vóórdat de controller de gegevens verwerkt. Aangezien TypeScript-types tijdens runtime verdwijnen, is runtime-validatie met bibliotheken zoals Zod of express-validator essentieel om ongeldige data en injecties tegen te houden. Voldoet een payload niet aan de regels, dan stuurt de middleware onmiddellijk een 400 Bad Request-fout terug.

### Over de vakken heen
In **ASP.NET Core (C#)** gebeurt dit via *Model Validation* en `Data Annotations` (zoals `[Required]`, `[StringLength]`) of met *FluentValidation*. Als het model ongeldig is, weigert het framework het verzoek direct met `ModelState.IsValid == false`.

### Codevoorbeeld
```typescript
import type { RequestHandler } from 'express';
import { z } from 'zod';

const createEventSchema = z.object({
  title: z.string().min(3),
  capacity: z.number().int().positive(),
});

export const validateCreateEvent: RequestHandler = (req, res, next) => {
  const result = createEventSchema.safeParse(req.body);
  if (!result.success) {
    res.status(400).json({ errors: result.error.flatten() });
    return;
  }
  req.body = result.data; // Gesaneerde en getypeerde data
  next();
};
```
