---
type: error
slug: "prg2-rest-post-missing-created-at-action"
foutcode: "Architectuurfout: POST retourneert 200 OK zonder Location-header"
titel: "Niet naleven van REST-conventie bij creatie van resources"
vak: "PRG2"
semester: "SEM3"
gerelateerde_begrippen: ["created-at-action", "rest", "endpoint"]
tags: ["rest", "http-status", "examenvalkuil", "controllers"]
---

# Architectuurfout: POST retourneert 200 OK zonder Location-header

### Waarom gebeurt dit?
Volgens de REST-standaarden moet een succesvol `POST`-verzoek dat een nieuwe resource aanmaakt antwoorden met HTTP `201 Created` en een `Location`-header die verwijst naar het `GET`-endpoint van die nieuwe entiteit. Studenten retourneren op examens vaak simpelweg `Ok(newEntity)` of een lege `Ok()`, wat leidt tot puntenaftrek.

### Hoe los je het meteen op?
Gebruik `CreatedAtAction()` in ASP.NET Core, verwijs naar de overeenkomstige `GetById`-methode en geef het id-parameterobject en de body mee.

```csharp
// ❌ FOUT: Gewone Ok() zonder 201 Created statuscode of Location header
[HttpPost]
public async Task<ActionResult> Create(CreateCustomerDto dto)
{
    var created = await _service.CreateAsync(dto);
    return Ok(created);
}

// ✅ GOED: Conforme RESTful implementatie met CreatedAtAction
[HttpPost]
public async Task<ActionResult<CustomerDto>> Create(CreateCustomerDto dto)
{
    var created = await _service.CreateAsync(dto);
    return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
}
```
