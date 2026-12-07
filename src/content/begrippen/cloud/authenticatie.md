---
type: begrip
slug: "authenticatie"
titel: "Authenticatie"
beginletter: "A"
vak: "CLOUD"
semester: "SEM3"
gerelateerde_vakken: ["PRG1", "DB"]
tags: ["security", "identity", "jwt", "tokens"]
---

# Authenticatie

*Het proces van het controleren en vaststellen van de identiteit van een gebruiker, proces of systeem. Het beantwoordt uitsluitend de vraag: "Wie ben jij?" aan de hand van geldige credentials zoals tokens of wachtwoorden.*

### Over de vakken heen
In **SQL** (SEM1) gebeurt authenticatie vaak via database-aanmeldgegevens (SQL-login of Windows/Entra ID). In **Cloud** verifieert de ASP.NET Core-beveiligingspijplijn binnenkomende JSON Web Tokens (JWT) op geldigheid en handtekening.

### Codevoorbeeld
```csharp
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.Authority = "https://login.microsoftonline.com/{TenantId}/v2.0";
        options.Audience = "api://shipit-identity";
    });
```
