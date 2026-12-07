---
type: error
slug: "cloud-http-401-unauthorized"
foutcode: "HTTP 401 Unauthorized"
titel: "Ontbrekende of ongeldige authenticatietoken"
vak: "CLOUD"
semester: "SEM3"
gerelateerde_begrippen: ["authenticatie", "jwt", "middleware"]
tags: ["security", "http", "tokens", "bearer"]
---

# HTTP 401 Unauthorized

### Waarom gebeurt dit?
Het aangeroepen API-endpoint is gemarkeerd met `[Authorize]` of `.RequireAuthorization()`, maar het binnenkomende HTTP-verzoek bevat geen geldige identiteitsgegevens. Dit ontstaat doordat de `Authorization: Bearer <token>` header ontbreekt in het verzoek (bijvoorbeeld in Postman, Scalar of `HttpClient`), het token verlopen is, of de handtekening/issuer niet overeenkomt met de serverconfiguratie.

### Hoe los je het meteen op?
1. Controleer of de client een JWT-token meestuurt in de headers.
2. Vraag eerst een geldig token op via de identity-provider of het token-endpoint.
3. Configureer in Swagger/Scalar of Postman het type `Bearer Token`.

```csharp
// ❌ FOUT: HTTP request versturen zonder Authorization header
var client = new HttpClient();
var response = await client.GetAsync("https://shipit.azurewebsites.net/api/shipments"); 
// Resultaat: 401 Unauthorized

// ✅ GOED: Bearer token toevoegen aan de default request headers
var client = new HttpClient();
client.DefaultRequestHeaders.Authorization = 
    new AuthenticationHeaderValue("Bearer", jwtTokenString);
var response = await client.GetAsync("https://shipit.azurewebsites.net/api/shipments");
```
