---
type: begrip
slug: "rbac"
titel: "Role-Based Access Control (RBAC)"
beginletter: "R"
vak: "CLOUD"
semester: "SEM3"
gerelateerde_vakken: ["DB", "PRG1"]
tags: ["security", "autorisatie", "rollen", "toegangsbeheer"]
---

# Role-Based Access Control (RBAC)

*Een beveiligingsmodel waarbij toegangsrechten tot specifieke acties en bronnen worden toegewezen op basis van gedefinieerde rollen binnen een organisatie, in plaats van individuele gebruikersrechten. Gebruikers krijgen vervolgens een of meerdere rollen toebedeeld.*

### Over de vakken heen
In **SQL** ken je database-rollen toe (`db_datareader`, `db_datawriter`). In Azure en **ASP.NET Core** koppel je rollen aan gebruikersaccounts en controleer je deze programmatisch via claims of attributen.

### Codevoorbeeld
```csharp
[Authorize(Roles = "Admin, Dispatcher")]
[HttpDelete("api/orders/{id}")]
public async Task<IActionResult> CancelOrder(string id)
{
    await _orderService.CancelAsync(id);
    return NoContent();
}
```
