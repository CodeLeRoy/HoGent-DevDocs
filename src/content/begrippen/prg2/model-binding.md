---
type: begrip
slug: "model-binding"
titel: "Model Binding"
beginletter: "M"
vak: "PRG2"
semester: "SEM3"
gerelateerde_vakken: ["HTML/JS/TS", "C#"]
tags: ["asp.net-core", "routing", "validatie"]
---

# Model Binding

*Het geautomatiseerde proces in ASP.NET Core dat gegevens uit HTTP-verzoeken (route-segmenten, query-parameters of JSON-body) converteert naar C#-parameters van een controllermethode.*

### Over de vakken heen
In **HTML/JS** stel je losse invoervelden samen in een URL of object. Model binding in **C#** mapt deze gegevens automatisch naar sterk getypeerde entiteiten en voert gelijktijdig de validatieregels uit.

### Codevoorbeeld
```csharp
// Route-data bindt aan 'id', query-parameter '?detail=true' bindt aan 'detail'
[HttpGet("{id}")]
public ActionResult GetCustomer([FromRoute] int id, [FromQuery] bool detail)
{
    return Ok(new { CustomerId = id, IncludeDetail = detail });
}
```
