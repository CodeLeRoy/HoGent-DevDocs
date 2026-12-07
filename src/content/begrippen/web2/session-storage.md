---
type: begrip
slug: "session-storage"
titel: "Session Storage"
beginletter: "S"
vak: "WEB2"
semester: "SEM2"
gerelateerde_vakken: ["Web 3", "Backend Development"]
tags: ["storage", "sessie", "web-storage-api"]
---

# Session Storage

*Onderdeel van de Web Storage API dat gegevens bewaart gekoppeld aan het specifieke geopende browsertabblad. Zodra de gebruiker het tabblad of de browser sluit, worden alle opgeslagen gegevens definitief gewist.*

### Over de vakken heen
In Web Development komt dit conceptueel overeen met `HttpSession` in backend-frameworks (zoals ASP.NET of Spring), maar met het verschil dat Session Storage puur lokaal in de browser client-side leeft en niet automatisch met elk netwerkverzoek naar de server reist.

### Codevoorbeeld
```javascript
// Bewaren voor de duur van het tabblad
sessionStorage.setItem("actieveStap", "stap-2");

// Ophalen
let huidigeStap = sessionStorage.getItem("actieveStap");
```
