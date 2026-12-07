---
type: begrip
slug: "api"
titel: "API (Application Programming Interface)"
beginletter: "A"
vak: "CLOUD"
semester: "SEM3"
gerelateerde_vakken: ["C#", "HTML/JS/TS"]
tags: ["architectuur", "rest", "http", "contracten"]
---

# API (Application Programming Interface)

*Een API stelt verschillende softwaretoepassingen in staat om gestructureerd en via afgesproken protocollen (zoals HTTP/REST) gegevens met elkaar uit te wisselen. In cloudomgevingen vormt het de primaire toegangspoort tot microservices en back-endsystemen.*

### Over de vakken heen
In **C#** (SEM1/SEM2) bouw je klassen en methodes voor interne logica, terwijl een API in **Cloud** die functionaliteit over het internet beschikbaar stelt via controllers of Minimal API-endpoints. In **HTML/JS/TS** (SEM2/SEM3) consumeer je deze endpoints via `fetch()` of `axios`.

### Codevoorbeeld
```csharp
[ApiController]
[Route("api/[controller]")]
public class PriceQuotesController : ControllerBase
{
    [HttpGet("{id}")]
    public async Task<ActionResult<PriceQuoteResponseContract>> GetById(string id)
    {
        var quote = await _quoteService.GetQuoteAsync(id);
        if (quote is null) return NotFound();
        return Ok(quote);
    }
}
```
