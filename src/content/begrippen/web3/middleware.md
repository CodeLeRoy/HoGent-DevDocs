---
type: begrip
slug: "middleware"
titel: "Middleware (Express)"
beginletter: "M"
vak: "WEB3"
semester: "SEM3"
gerelateerde_vakken: ["C# ASP.NET", "Web Services", "CLOUD"]
tags: ["express", "node", "backend", "pipeline", "aspnet-core"]
---

# Middleware (Express & ASP.NET Core)

Middleware bestaat uit softwarecomponenten die in een keten (pipeline) worden geassembleerd om inkomende HTTP-verzoeken en uitgaande antwoorden te verwerken. In Express heeft elke middlewarefunctie toegang tot het request-object (`req`), het response-object (`res`) en de volgende functie in de HTTP-levenscyclus (`next`). Elk onderdeel kan logica uitvoeren vóór en na de volgende schakel om verzoeken te verrijken, valideren of beveiligen, of het verzoek vroegtijdig afbreken (*short-circuiting*).

### Over de vakken heen
In **Cloud Ontwikkeling (`CLOUD`)** met **ASP.NET Core (C#)** werkt de *Middleware Pipeline* volgens exact hetzelfde *Chain of Responsibility*-ontwerppatroon als `app.use(...)` in Express (**WEB3**). Elk webverzoek passeert in een strikte volgorde verplichte middleware-lagen voor onder meer HTTPS-redirectie, CORS (`UseCors`), authenticatie (`UseAuthentication`), autorisatie (`UseAuthorization`) en globale exception handling.

### Codevoorbeeld
```typescript
// WEB3 (Express): Logging middleware
import type { RequestHandler } from 'express';

export const requestLogger: RequestHandler = (req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next(); // Geef controle door aan de volgende functie
};

app.use(express.json());
app.use(requestLogger);
```

```csharp
// CLOUD (ASP.NET Core): Custom Exception Handling Middleware
app.Use(async (context, next) =>
{
    try
    {
        await next(context);
    }
    catch (Exception ex)
    {
        context.Response.StatusCode = StatusCodes.Status500InternalServerError;
        await context.Response.WriteAsJsonAsync(new { error = ex.Message });
    }
});
```
