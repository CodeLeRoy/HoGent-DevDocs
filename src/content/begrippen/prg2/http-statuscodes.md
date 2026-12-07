---
type: begrip
slug: "http-statuscodes"
titel: "HTTP Statuscodes"
beginletter: "H"
vak: "PRG2"
semester: "SEM3"
gerelateerde_vakken: ["HTML/JS/TS"]
tags: ["http", "rest", "error-handling"]
---

# HTTP Statuscodes

*Gestandaardiseerde driecijferige numerieke codes die de server terugstuurt om het resultaat van een HTTP-verzoek aan te geven. Ze zijn ingedeeld in categorieën: 2xx (succes), 4xx (clientfout) en 5xx (serverfout).*

### Over de vakken heen
In **JavaScript** controleert de front-end developer `response.ok` of de specifieke `response.status` (zoals 404 of 400) om de juiste foutmeldingen te tonen in de gebruikersinterface.

### Codevoorbeeld
```csharp
// Voorbeelden van helpers die statuscodes retourneren in ASP.NET Core:
return Ok();                  // 200 OK
return CreatedAtAction(...);  // 201 Created
return BadRequest();          // 400 Bad Request
return NotFound();            // 404 Not Found
return StatusCode(500);       // 500 Internal Server Error
```
