---
type: begrip
slug: "cookie"
titel: "Cookie"
beginletter: "C"
vak: "WEB2"
semester: "SEM2"
gerelateerde_vakken: ["Web 3", "Backend Development", "Security"]
tags: ["storage", "http", "netwerk", "beveiliging"]
---

# Cookie

*Een klein tekstbestandje bestaande uit key-valueparen dat door de browser wordt opgeslagen en bij elk HTTP-verzoek naar het bijhorende domein automatisch wordt meegestuurd. Het wordt voornamelijk gebruikt om stateless communicatie te overbruggen via sessie-identificatie en inlogtokens.*

### Over de vakken heen
In Backend Development (ASP.NET Core / Express) worden cookies uitgelezen via HTTP Request Headers (`Cookie`) en ingesteld via Response Headers (`Set-Cookie`). Cookies zijn essentieel voor authenticatie en CSRF-beveiliging, in tegenstelling tot Web Storage die puur lokaal in JavaScript blijft.

### Codevoorbeeld
```javascript
// Eenvoudige demonstratie van een cookie instellen via JavaScript
document.cookie = "gebruikersnaam=Jan; max-age=3600; path=/";
```
