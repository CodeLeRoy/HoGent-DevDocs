---
type: begrip
slug: "endpoint"
titel: "Endpoint"
beginletter: "E"
vak: "PRG2"
semester: "SEM3"
gerelateerde_vakken: ["HTML/JS/TS"]
tags: ["rest", "routing", "http"]
---

# Endpoint

*Een specifieke URI in combinatie met een HTTP-methode (zoals `GET /api/customers/5`) waarop een webserver luistert naar inkomende verzoeken. Het vormt het aanspreekpunt voor clients om interactie te hebben met een bepaalde resource.*

### Over de vakken heen
In **HTML/JS** richt een `fetch('https://api.../customers')` zich rechtstreeks op een endpoint dat in **PRG2** via een controller action wordt gedefinieerd en afgehandeld.

### Codevoorbeeld
```csharp
[HttpGet("{id}")] // Endpoint: GET api/customers/{id}
public async Task<ActionResult<CustomerDto>> GetCustomer(int id)
{
    // Logica
}
```
