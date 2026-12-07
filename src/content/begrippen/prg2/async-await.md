---
type: begrip
slug: "async-await"
titel: "Async & Await"
beginletter: "A"
vak: "PRG2"
semester: "SEM3"
gerelateerde_vakken: ["C#", "HTML/JS/TS"]
tags: ["asynchroon", "threading", "performance"]
---

# Async & Await

*C#-sleutelwoorden waarmee asynchrone methodes worden gedefinieerd en aangeroepen zonder de huidige thread te blokkeren. Terwijl een externe I/O-taak (zoals een databasequery) loopt, kan de thread andere inkomende HTTP-verzoeken verwerken.*

### Over de vakken heen
In **JavaScript / TypeScript (SEM2)** gebruik je exact dezelfde syntax (`async`/`await`) met Promises om trage netwerkrequests via `fetch()` af te handelen.

### Codevoorbeeld
```csharp
public async Task<ActionResult<CustomerDto>> GetCustomerAsync(int id)
{
    var customer = await _repository.GetByIdAsync(id);
    if (customer == null) return NotFound();
    return Ok(customer);
}
```
