---
type: error
slug: "web3-unhandled-middleware-hang"
foutcode: "Request Timeout / Client hangs indefinitely in Express route"
titel: "Vergeten van next() of response-afsluiting in middleware"
vak: "WEB3"
semester: "SEM3"
gerelateerde_begrippen: ["middleware", "next-function"]
tags: ["express", "node", "lifecycle", "timeout"]
---

# Request Timeout / Client hangs indefinitely in Express route

### Waarom gebeurt dit?
Express doorloopt de middlewareketen strikt lineair. Iedere middlewarefunctie heeft de plicht om óf een response te beëindigen (bijvoorbeeld via `res.json()`), óf de controle expliciet over te dragen naar de volgende functie via `next()`. Als je een middleware schrijft die data verwerkt of logs wegschrijft, maar noch een antwoord stuurt noch `next()` aanroept, blijft het verzoek oneindig in de wacht staan tot de browser of Bruno een time-out geeft.

### Hoe los je het meteen op?
Zorg dat elk mogelijk codepad in een middlewarefunctie eindigt met `next()` of een expliciete foutafhandeling.

```typescript
// ❌ FOUT: requestlogger geeft controle niet door; browser blijft laden
export const requestLogger = (req: Request, res: Response, next: NextFunction) => {
  console.log(`${req.method} ${req.path}`);
  // vergeten: next();
};

// ✅ GOED: next() geeft het verzoek door aan de volgende middleware/controller
export const requestLogger = (req: Request, res: Response, next: NextFunction) => {
  console.log(`${req.method} ${req.path}`);
  next();
};
```
