---
type: begrip
slug: "httponly-cookie"
titel: "HttpOnly Cookie"
beginletter: "H"
vak: "WEB3"
semester: "SEM3"
gerelateerde_vakken: ["Security Basics", "Web 2", "C#"]
tags: ["security", "cookies", "jwt", "authenticatie"]
---

# HttpOnly Cookie

Een `HttpOnly`-cookie is een HTTP-cookievoorziening die door de server wordt ingesteld en door webbrowsers strikt wordt afgeschermd van client-side JavaScript via `document.cookie`. In Web 3 worden JWT-tokens opgeslagen in een `HttpOnly`, `secure` en `sameSite`-cookie om sessies te bewaren. Dit beschermt het authenticatietoken tegen diefstal via Cross-Site Scripting (XSS)-aanvallen.

### Over de vakken heen
In **Web 2** bewaarde je data vaak in `localStorage`, wat kwetsbaar is voor scriptinjecties. In **ASP.NET Core (C#)** gebruikt de standaard cookie-authenticatie (`app.UseAuthentication()`) onder de motorkap identiek geconfigureerde HttpOnly-cookies om identity-tickets te transporteren.

### Codevoorbeeld
```typescript
// Token opslaan in beveiligde cookie in Express
res.cookie('access_token', token, {
  httpOnly: true,                          // Onbereikbaar voor JavaScript
  secure: process.env.NODE_ENV === 'production', // Alleen over HTTPS
  sameSite: 'lax',                         // Biedt basisbescherming tegen CSRF
  maxAge: 60 * 60 * 1000,                  // 1 uur geldig
  path: '/',
});
```
