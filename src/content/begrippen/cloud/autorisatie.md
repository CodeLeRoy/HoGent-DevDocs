---
type: begrip
slug: "autorisatie"
titel: "Autorisatie"
beginletter: "A"
vak: "CLOUD"
semester: "SEM3"
gerelateerde_vakken: ["PRG1", "DB"]
tags: ["security", "rbac", "claims", "policies"]
---

# Autorisatie

*Het controlemechanisme dat bepaalt welke specifieke acties en bronnen een reeds geauthenticeerde gebruiker mag raadplegen of bewerken. Het beantwoordt de vraag: "Wat mag jij doen?".*

### Over de vakken heen
In **SQL** gebruik je `GRANT` of `REVOKE` op tabellen en stored procedures. In **C# / Cloud** pas je het attribuut `[Authorize]` toe op controller-endpoints of minimal API's op basis van rollen of claims.

### Codevoorbeeld
```csharp
[Authorize(Roles = "WarehouseManager")]
[HttpPost("api/shipments")]
public async Task<IActionResult> CreateShipment([FromBody] ShipmentRequest request)
{
    // Alleen toegankelijk voor gebruikers met de rol WarehouseManager
    return Created();
}
```
