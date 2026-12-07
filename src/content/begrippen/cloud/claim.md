---
type: begrip
slug: "claim"
titel: "Claim"
beginletter: "C"
vak: "CLOUD"
semester: "SEM3"
gerelateerde_vakken: ["PRG1"]
tags: ["security", "identity", "jwt", "autorisatie"]
---

# Claim

*Een sleutel-waardepaar gekoppeld aan een identiteit dat een eigenschap beschrijft, zoals een e-mailadres, rol, afdeling of specifieke toestemming. Claims worden digitaal ondertekend meegeleverd in beveiligingstokens zoals JWT's.*

### Over de vakken heen
In **C#** wordt een gebruiker voorgesteld door een `ClaimsPrincipal` die een verzameling `Claim`-objecten bevat. Dit vervangt statische boolean velden (zoals `IsAdmin`) door flexibele, herbruikbare metadata.

### Codevoorbeeld
```csharp
// Token payload voorbeeld (conceptueel):
// { "sub": "12345", "role": "Dispatcher", "email": "voornaam.naam@student.hogent.be" }

app.MapGet("/profile", (ClaimsPrincipal user) =>
{
    var email = user.FindFirstValue(ClaimTypes.Email);
    var role = user.FindFirstValue(ClaimTypes.Role);
    return Results.Ok(new { email, role });
}).RequireAuthorization();
```
