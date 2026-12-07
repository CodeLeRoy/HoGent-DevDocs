---
type: begrip
slug: "zod"
titel: "Zod"
beginletter: "Z"
vak: "WEB3"
semester: "SEM3"
gerelateerde_vakken: ["C#", "Databanken", "Software Architecture"]
tags: ["validatie", "typescript", "schemas", "fullstack"]
---

# Zod

Zod is een TypeScript-first schema-declaratie- en validatiebibliotheek waarmee ontwikkelaars runtime-validatieregels opstellen voor onbekende data. Het bijzondere aan Zod is dat het schema fungeert als de centrale bron van waarheid: met het utility-type `z.infer<typeof schema>` leidt TypeScript het statische compile-time type automatisch af uit het schema. In Web 3 wordt Zod zowel in de front-end (gekoppeld aan React Hook Form via `@hookform/resolvers/zod`) als in de Express-backend gebruikt.

### Over de vakken heen
In **C#** gebruik je bibliotheken zoals **FluentValidation** om formele validatieregels los van het datamodel te definiëren. In relationele databanken (**SQL**) komt dit overeen met het afdwingen van *CHECK-constraints* en lengtebeperkingen (`VARCHAR(50)`).

### Codevoorbeeld
```typescript
import { z } from 'zod';

// Definieer het schema (runtime validatie)
export const registerSchema = z.object({
  email: z.string().email('Ongeldig e-mailadres'),
  password: z.string().min(8, 'Wachtwoord moet minstens 8 tekens bevatten'),
});

// Leid het TypeScript-type automatisch af (compile-time type)
export type RegisterInput = z.infer<typeof registerSchema>;
```
