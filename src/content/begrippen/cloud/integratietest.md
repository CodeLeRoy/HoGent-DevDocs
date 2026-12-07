---
type: begrip
slug: "integratietest"
titel: "Integratietest (Integration Test)"
beginletter: "I"
vak: "CLOUD"
semester: "SEM3"
gerelateerde_vakken: ["C#", "Testing"]
tags: ["kwaliteit", "test-pyramid", "webapplicationfactory", "api"]
---

# Integratietest (Integration Test)

*Een geautomatiseerde test die verifieert of verschillende samenwerkende onderdelen van een applicatie (zoals controllers, routing, middleware en de database) correct met elkaar integreren. Deze laag bevindt zich in het midden van de testpiramide.*

### Over de vakken heen
Waar een unit test in **C#** externe afhankelijkheden weg-mockt, start een integratietest in **Cloud** een in-memory testserver op via `WebApplicationFactory` om echte HTTP-verzoeken door de volledige ASP.NET Core-pijplijn te sturen.

### Codevoorbeeld
```csharp
public class QuotesApiTests : IClassFixture<WebApplicationFactory<Program>>
{
    private readonly HttpClient _client;
    public QuotesApiTests(WebApplicationFactory<Program> factory) => _client = factory.CreateClient();

    [Fact]
    public async Task GetQuote_UnknownId_ReturnsNotFound()
    {
        var response = await _client.GetAsync("/api/pricequotes/non-existing-id");
        Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
    }
}
```
