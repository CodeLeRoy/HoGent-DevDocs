---
type: begrip
slug: "app-error"
titel: "AppError"
beginletter: "A"
vak: "WEB3"
semester: "SEM3"
gerelateerde_vakken: ["C#", "Programmeren Gevorderd"]
tags: ["express", "error-handling", "backend", "exceptions"]
---

# AppError

Een `AppError` is een zelfgeschreven JavaScript-foutklasse die overerft van de ingebouwde `Error` om operationele, verwachte fouten eenduidig te modelleren in een Express-backend. Hiermee koppel je een specifieke HTTP-statuscode (zoals 400 of 404) en een foutcode aan een uitzondering. De centrale error-handling middleware kan deze fouten vervolgens gecontroleerd vertalen naar een nette JSON-foutrespons voor de client.

### Over de vakken heen
In **C#** komt dit exact overeen met een custom exception class (bijvoorbeeld `DomainException : Exception` of `NotFoundException`). Waar je in C# sterke typed exceptions vangt in try-catch-blokken of een `ExceptionFilter`, gooi je in Express `throw new AppError(...)` die doorgegeven wordt naar de centrale foutmiddleware.

### Codevoorbeeld
```typescript
export class AppError extends Error {
  constructor(
    public readonly statusCode: number,
    message: string,
    public readonly code?: string
  ) {
    super(message);
  }
}

// Gebruik in een service
if (!event) {
  throw new AppError(404, 'Evenement niet gevonden', 'EVENT_NOT_FOUND');
}
```
