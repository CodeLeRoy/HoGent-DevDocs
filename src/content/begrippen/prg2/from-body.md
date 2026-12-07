---
type: begrip
slug: "from-body"
titel: "[FromBody]"
beginletter: "F"
vak: "PRG2"
semester: "SEM3"
gerelateerde_vakken: ["HTML/JS/TS", "C#"]
tags: ["model-binding", "controllers", "json"]
---

# [FromBody]

*Een parameter-attribuut in ASP.NET Core dat aangeeft dat de waarde van een parameter uit de HTTP-verzoekbody (meestal JSON) moet worden gedeserialiseerd. Het wordt typisch gebruikt bij `POST` en `PUT` operaties.*

### Over de vakken heen
In **JavaScript** verstuur je een JSON-string via `body: JSON.stringify(data)`. In **C#** zorgt `[FromBody]` ervoor dat deze JSON-tekst direct wordt omgezet in een sterk getypeerd C#-object.

### Codevoorbeeld
```csharp
[HttpPost]
public async Task<ActionResult> Create([FromBody] CreateCustomerDto dto)
{
    await _service.CreateAsync(dto);
    return Ok();
}
```
