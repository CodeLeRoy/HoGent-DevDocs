---
type: begrip
slug: "action-result"
titel: "ActionResult<T>"
beginletter: "A"
vak: "PRG2"
semester: "SEM3"
gerelateerde_vakken: ["PRG1"]
tags: ["asp.net-core", "controllers", "http-response"]
---

# `ActionResult<T>`

*Een generiek resultaattype in ASP.NET Core dat toelaat om zowel een specifiek datatype als een HTTP-statuscode (zoals 200 Ok of 404 NotFound) terug te sturen vanuit een controlleraction. Hierdoor blijft de methode sterk getypeerd voor API-documentatie tools en flexibel in foutafhandeling.*

### Over de vakken heen
In **C# (SEM1/SEM2)** returnen methodes meestal een vast type (bv. `Customer` of `void`). In **PRG2** fungeert `` `ActionResult<T>` `` als een wrapper die business-objecten koppelt aan het HTTP-protocol (statuscodes en body).

### Codevoorbeeld
```csharp
[HttpGet("{id}")]
public ActionResult<CustomerDto> GetById(int id)
{
    var customer = _customerService.FindById(id);
    if (customer == null)
    {
        return NotFound(); // 404 statuscode
    }
    return Ok(customer); // 200 statuscode met data
}
```
