---
type: begrip
slug: "api-controller-attribute"
titel: "[ApiController]"
beginletter: "A"
vak: "PRG2"
semester: "SEM3"
gerelateerde_vakken: ["PRG1"]
tags: ["asp.net-core", "annotations", "routing"]
---

# [ApiController]

*Een klasse-attribuut dat ASP.NET Core vertelt dat een controller specifiek bedoeld is voor een Web API. Het activeert automatische 400 Bad Request responses bij ongeldige invoer, automatische model binding en gestandaardiseerde foutmeldingen.*

### Over de vakken heen
Net zoals data-annotaties in **C#** (zoals `[Required]`) metadata toevoegen aan properties, voegt `[ApiController]` metadata en runtime-gedrag toe aan controllerklassen.

### Codevoorbeeld
```csharp
[ApiController]
[Route("api/[controller]")]
public class CustomersController : ControllerBase
{
    // Endpoints handelen automatisch model validatie af
}
```
