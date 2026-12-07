---
type: begrip
slug: "event-target-vs-currenttarget"
titel: "event.target vs. event.currentTarget"
beginletter: "E"
vak: "WEB2"
semester: "SEM2"
gerelateerde_vakken: ["Web 3", "C# Programmeren"]
tags: ["events", "dom", "event-handling"]
---

# event.target vs. event.currentTarget

*Twee eigenschappen van het event-object: `target` verwijst naar het diepste DOM-element waar de actie daadwerkelijk plaatsvond, terwijl `currentTarget` verwijst naar het element waaraan de actieve event listener is gekoppeld.*

### Over de vakken heen
In C# event handlers komt `currentTarget` overeen met de `sender`-parameter van het event, terwijl `target` vergelijkbaar is met `e.OriginalSource` in WPF routed events.

### Codevoorbeeld
```javascript
const knop = (event) => {
    console.log("Geklikt op:", event.target);
    console.log("Listener geregistreerd op:", event.currentTarget);
};
```
