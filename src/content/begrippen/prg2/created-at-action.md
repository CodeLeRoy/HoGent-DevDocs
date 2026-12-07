---
type: begrip
slug: "created-at-action"
titel: "CreatedAtAction"
beginletter: "C"
vak: "PRG2"
semester: "SEM3"
gerelateerde_vakken: ["PRG1"]
tags: ["http-status", "rest", "controllers"]
---

# CreatedAtAction

*Een ingebouwde helpermethode in ASP.NET Core die een HTTP 201 Created respons genereert. De respons bevat het nieuw aangemaakte object in de body en voegt een `Location`-header toe met de URL waar de nieuwe resource geraadpleegd kan worden.*

### Over de vakken heen
Voldoet aan de formele **REST**-standaarden waarbij een `POST`-actie niet enkel status 200 teruggeeft, maar expliciet 201 met een URI naar het nieuwe identificatienummer.

### Codevoorbeeld
```csharp
[HttpPost]
public async Task<ActionResult<CustomerDto>> Create(CreateCustomerDto dto)
{
    var created = await _customerService.CreateAsync(dto);
    return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
}
```
