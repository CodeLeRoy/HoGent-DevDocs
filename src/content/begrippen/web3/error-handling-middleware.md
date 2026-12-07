---
type: begrip
slug: "error-handling-middleware"
titel: "Error-handling Middleware"
beginletter: "E"
vak: "WEB3"
semester: "SEM3"
gerelateerde_vakken: ["C#", "Web Services"]
tags: ["express", "node", "backend", "middleware"]
---

# Error-handling Middleware

Error-handling middleware is een speciaal type Express-middlewarefunctie die altijd exact vier parameters ontvangt: `(err, req, res, next)`. Express herkent deze functie aan zijn ariteit (vier argumenten) en activeert hem zodra een eerdere middleware of controller een fout gooit of `next(err)` aanroept. Deze middleware staat altijd als allerlaatste geregistreerd in de keten om fouten centraal te loggen en te vertalen naar veilige HTTP-responses zonder gevoelige stacktraces te lekken.

### Over de vakken heen
In **ASP.NET Core (C#)** komt dit overeen met de globale `UseExceptionHandler`-middleware of custom exception middleware die ongehandelde fouten onderschept en omzet in een RFC 7807 Problem Details response.

### Codevoorbeeld
```typescript
import type { ErrorRequestHandler } from 'express';

export const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Interne serverfout';

  console.error(`[Fout] ${req.method} ${req.path}:`, err);

  res.status(statusCode).json({
    message: statusCode === 500 ? 'Er is iets misgelopen' : message,
    code: err.code,
  });
};
```
