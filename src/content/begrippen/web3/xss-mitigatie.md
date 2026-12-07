---
type: begrip
slug: "xss-mitigatie"
titel: "XSS-mitigatie"
beginletter: "X"
vak: "WEB3"
semester: "SEM3"
gerelateerde_vakken: ["Security Basics", "Web 1", "Web 2"]
tags: ["security", "xss", "react", "helmet", "cookies"]
---

# XSS-mitigatie

XSS-mitigatie omvat het geheel aan verdedigingsmaatregelen om Cross-Site Scripting-aanvallen te verhinderen, waarbij een aanvaller kwaadaardige JavaScript-code probeert te injecteren in de browser van andere gebruikers. In Web 3 wordt dit op drie niveaus aangepakt: React ontsnapt standaard alle data in JSX, authenticatietokens worden opgeslagen in `HttpOnly`-cookies zodat scripts er niet bij kunnen, en Helmet voegt defensieve HTTP-headers toe aan Express-antwoorden.

### Over de vakken heen
In **Web 1 en 2** leerde je dat `innerHTML` gevaarlijk is en vervangen moet worden door `textContent`. In **C# ASP.NET Core** beveiligt de Razor-engine views automatisch via HTML-encoding en stelt het framework security-headers in.

### Codevoorbeeld
```typescript
import helmet from 'helmet';

// Express backend voorzien van defensieve security headers
const app = express();
app.use(helmet()); // Beveiligt o.a. tegen content-sniffing en XSS

// React ontsnapt gevaarlijke strings automatisch:
// <div>{untrustedUserInput}</div> // Veilig gerenderd als tekst
```
