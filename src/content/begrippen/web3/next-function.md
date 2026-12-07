---
type: begrip
slug: "next-function"
titel: "NextFunction"
beginletter: "N"
vak: "WEB3"
semester: "SEM3"
gerelateerde_vakken: ["C#", "Design Patterns"]
tags: ["express", "middleware", "flow-control"]
---

# NextFunction

`NextFunction` is het TypeScript-type van de callbackfunctie die aan Express-middleware wordt meegegeven om de uitvoering expliciet over te dragen naar de volgende schakel in de keten. Zonder een aanroep naar `next()` (of het beëindigen van de response via `res.json()`) raakt de request-flow geblokkeerd en blijft de client oneindig wachten op een antwoord. Wordt een foutargument meegegeven (`next(error)`), dan slaat Express alle reguliere routes over en springt direct naar de error-handling middleware.

### Over de vakken heen
In **ASP.NET Core (C#)** komt dit overeen met de delegate `RequestDelegate next` die je aanroept via `await _next(context)` binnen een custom middleware-klasse.

### Codevoorbeeld
```typescript
import type { Request, Response, NextFunction } from 'express';

export const checkMaintenance = (req: Request, res: Response, next: NextFunction) => {
  if (process.env.MAINTENANCE_MODE === 'true') {
    res.status(503).json({ message: 'Dienst tijdelijk niet beschikbaar' });
    return; // Response beëindigd, geen next()
  }
  next(); // Doorgeven naar volgende route of middleware
};
```
