---
type: begrip
slug: "local-storage"
titel: "Local Storage"
beginletter: "L"
vak: "WEB2"
semester: "SEM2"
gerelateerde_vakken: ["Web 3", "Mobile Development", "Databases"]
tags: ["storage", "persistentie", "web-storage-api"]
---

# Local Storage

*Onderdeel van de Web Storage API waarmee je key-valueparen persistent in de browser bewaart per domein. De gegevens blijven bewaard, zelfs nadat de browser of de computer wordt afgesloten.*

### Over de vakken heen
Local Storage fungeert als een eenvoudige NoSQL key-value store aan de clientzijde (ongeveer 5MB limiet). In C# desktoptoepassingen gebruik je app settings of een lokale SQLite-database; in mobiele apps komt dit overeen met `SharedPreferences` (Android) of `UserDefaults` (iOS).

### Codevoorbeeld
```javascript
// Gegevens opslaan (complexe objecten als JSON)
const instellingen = { thema: "donker", geluid: true };
localStorage.setItem("app.settings", JSON.stringify(instellingen));

// Gegevens uitlezen
let opgeslagen = JSON.parse(localStorage.getItem("app.settings"));
console.log(opgeslagen.thema); // "donker"
```
