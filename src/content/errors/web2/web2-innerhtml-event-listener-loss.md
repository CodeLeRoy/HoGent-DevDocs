---
type: error
slug: "web2-innerhtml-event-listener-loss"
foutcode: "Broken Listeners na innerHTML mutatie"
titel: "Verlies van event listeners en DOM-nodes door innerHTML +="
vak: "WEB2"
semester: "SEM2"
gerelateerde_begrippen: ["innerhtml", "insertadjacenthtml", "appendchild-removechild"]
tags: ["dom", "performance", "events", "examenvalkuil"]
---

# Broken Listeners na innerHTML mutatie

### Waarom gebeurt dit?
Wanneer je `element.innerHTML += "..."` gebruikt, converteert de browser alle bestaande kind-elementen eerst naar HTML-tekst, gooit hij de originele DOM-nodes volledig weg en bouwt hij vanaf nul nieuwe nodes op. Hierdoor worden alle reeds geregistreerde event listeners op de bestaande kinderen onherroepelijk vernietigd en kloppen bestaande JavaScript-referenties naar die elementen niet meer.

### Hoe los je het meteen op?
Gebruik `insertAdjacentHTML("beforeend", ...)` om nieuwe HTML toe te voegen zonder de bestaande DOM-kinderen te vernietigen, of maak expliciet een node aan via `document.createElement()` en voeg deze toe met `appendChild()`.

```javascript
const lijst = document.querySelector("#ingrediënten");

// ❌ FOUT: Vernietigt en herbouwt alle <li>'s; bestaande click-listeners gaan verloren!
lijst.innerHTML += "<li>Kaas</li>";

// ✅ GOED: Voegt het element toe met behoud van bestaande DOM-nodes en listeners
lijst.insertAdjacentHTML("beforeend", "<li>Kaas</li>");
```
