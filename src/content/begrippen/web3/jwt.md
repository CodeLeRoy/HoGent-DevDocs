---
type: begrip
slug: "jwt"
titel: "JSON Web Token (JWT)"
beginletter: "J"
vak: "WEB3"
semester: "SEM3"
gerelateerde_vakken: ["Security Basics", "Web Services", "C#", "CLOUD"]
tags: ["security", "authenticatie", "tokens", "node"]
---

# JSON Web Token (JWT)

Een JSON Web Token (JWT) is een compacte, url-veilige standaard (RFC 7519) om claims tussen een client en server uit te wisselen. Een token bestaat uit drie base64url-gecodeerde delen gescheiden door punten: een header, een payload met gebruikersclaims en een cryptografische handtekening. Een JWT is **ondertekend, niet versleuteld**: iedereen kan de payload lezen, maar de server kan met een geheim controleren of er met de inhoud geknoeid is.

### Over de vakken heen
In **C# Web API** en **Cloud Ontwikkeling (`CLOUD`)** is JWT de de-facto industriestandaard voor stateless authenticatie tussen microservices via `JwtBearerHandler`. Waar **Web 3** het JWT doorgaans in een `HttpOnly`-cookie plaatst tegen XSS, sturen clients en microservices in **CLOUD** het token vaak mee in de HTTP-header `Authorization: Bearer <token>`, waarna de ASP.NET Core authenticatiemiddleware de handtekening verifieert en automatisch de `User.Claims`-collectie (`ClaimsPrincipal`) vult.

### Codevoorbeeld
```typescript
import jwt from 'jsonwebtoken';

// Token aanmaken op de server met claims (WEB3 - Node/Express)
const token = jwt.sign(
  { sub: String(user.id), role: user.role },
  process.env.JWT_SECRET!,
  { expiresIn: '1h' }
);

// Token verifiëren in middleware
const payload = jwt.verify(token, process.env.JWT_SECRET!) as AuthPayload;
```

```text
# HTTP-request met Bearer JWT naar een microservice (CLOUD)
GET /api/shipments HTTP/1.1
Host: shipit.azurewebsites.net
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NSIsIm5hbWUiOiJTdGVmYW4ifQ.xyz...
```
