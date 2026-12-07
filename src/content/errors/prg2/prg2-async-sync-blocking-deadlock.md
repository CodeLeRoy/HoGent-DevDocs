---
type: error
slug: "prg2-async-sync-blocking-deadlock"
foutcode: "System.AggregateException: One or more errors occurred. (Result / Wait blocking)"
titel: "Blokkeren van threads door .Result of .Wait() in plaats van await"
vak: "PRG2"
semester: "SEM3"
gerelateerde_begrippen: ["async-await", "task", "kestrel"]
tags: ["asynchroon", "threading", "performance", "deadlock"]
---

# System.AggregateException: One or more errors occurred. (Result / Wait blocking)

### Waarom gebeurt dit?
Dit ontstaat door het synchroniseren van asynchrone code via `.Result` of `.Wait()` in plaats van het `await`-sleutelwoord. Hierdoor wordt de huidige thread van de Kestrel-threadpool geblokkeerd terwijl hij wacht op de I/O-taak, wat kan leiden tot ernstige 'thread starvation', performantieverlies of zelfs deadlocks onder belasting.

### Hoe los je het meteen op?
Maak de methode asynchroon van controller tot repository: retourneer `` `Task<ActionResult<T>>` `` en gebruik altijd `await`.

```csharp
// ❌ FOUT: Blokkerend aanroepen van asynchrone data-operatie
[HttpGet("{id}")]
public ActionResult<CustomerDto> GetCustomer(int id)
{
    var customer = _customerRepository.GetByIdAsync(id).Result; // Blokkeert de thread!
    return Ok(customer);
}

// ✅ GOED: Maak de actie 'async Task<...>' en gebruik await
[HttpGet("{id}")]
public async Task<ActionResult<CustomerDto>> GetCustomer(int id)
{
    var customer = await _customerRepository.GetByIdAsync(id);
    if (customer == null) return NotFound();
    return Ok(customer);
}
```
