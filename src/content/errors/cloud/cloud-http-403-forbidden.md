---
type: error
slug: "cloud-http-403-forbidden"
foutcode: "HTTP 403 Forbidden"
titel: "Gebruiker mist vereiste rol of autorisatieclaim"
vak: "CLOUD"
semester: "SEM3"
gerelateerde_begrippen: ["autorisatie", "claim", "rbac"]
tags: ["security", "roles", "claims", "http"]
---

# HTTP 403 Forbidden

### Waarom gebeurt dit?
De gebruiker is succesvol geauthenticeerd (het token is geldig), maar heeft onvoldoende rechten om de specifieke actie uit te voeren. Het endpoint vereist bijvoorbeeld de rol `WarehouseManager` (`[Authorize(Roles = "WarehouseManager")]`), terwijl het token van de gebruiker enkel de rol `Dispatcher` of geen rollen bevat.

### Hoe los je het meteen op?
1. Inspecteer de payload van het JWT-token (bijvoorbeeld via `jwt.ms` of `jwt.io`) en controleer het `role` of `claim`-veld.
2. Ken de vereiste rol toe aan de account in de database of IdentityServer.
3. Zorg dat de API-policy in ASP.NET Core controleert op de juiste claimtypen.

```csharp
// ❌ FOUT: Te strikte hardcoded rol of foutief claimtype controleren
[Authorize(Roles = "SuperAdmin")] // Gebruikers hebben in het project de rol "Admin"
[HttpDelete("api/orders/{id}")]
public IActionResult DeleteOrder(string id) => NoContent();

// ✅ GOED: Matchen met de rollen/claims die daadwerkelijk in het JWT-token zitten
[Authorize(Roles = "Admin, WarehouseManager")]
[HttpDelete("api/orders/{id}")]
public IActionResult DeleteOrder(string id) => NoContent();
```
