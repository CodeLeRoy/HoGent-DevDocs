---
type: begrip
slug: "httpclient"
titel: "HttpClient & IHttpClientFactory"
beginletter: "H"
vak: "CLOUD"
semester: "SEM3"
gerelateerde_vakken: ["C#", "HTML/JS/TS"]
tags: ["networking", "rest", "open-data", "dependency-injection"]
---

# HttpClient & IHttpClientFactory

*Een bibliotheekklasse in .NET om HTTP-verzoeken te versturen naar en antwoorden te ontvangen van externe web-APIs. `IHttpClientFactory` beheert de onderliggende socketverbindingen efficiënt om resource-uitputting (socket exhaustion) te voorkomen.*

### Over de vakken heen
In **C#** gebruik je dit om Open Data-bronnen en andere microservices synchroon te bevragen via GET/POST. Dit is het C#-equivalent van de `fetch()` API in **JavaScript/TypeScript**.

### Codevoorbeeld
```csharp
public class OpenDataService
{
    private readonly HttpClient _client;
    public OpenDataService(HttpClient client) => _client = client;

    public async Task<WeatherData?> GetWeatherAsync(string city)
    {
        return await _client.GetFromJsonAsync<WeatherData>($"https://api.weather.com/v1/{city}");
    }
}
```
