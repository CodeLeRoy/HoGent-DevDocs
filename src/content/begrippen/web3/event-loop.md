---
type: begrip
slug: "event-loop"
titel: "Event Loop"
beginletter: "E"
vak: "WEB3"
semester: "SEM3"
gerelateerde_vakken: ["Besturingssystemen", "Computerarchitectuur"]
tags: ["node", "javascript", "concurrency", "asynchroon"]
---

# Event Loop

De Event Loop is het centrale afhandelingsmechanisme van de single-threaded Node.js-runtime dat asynchrone I/O-taken coördineert. Terwijl databasequeries of netwerkaanroepen op de achtergrond worden afgehandeld door het besturingssysteem, blijft de hoofdthread vrij om andere inkomende HTTP-requests te verwerken. Zware synchrone berekeningen blokkeren de Event Loop daarentegen voor álle gebruikers tegelijk en moeten vermeden worden.

### Over de vakken heen
In **C#** en traditionele backend-omgevingen wordt concurrency meestal opgevangen met een *thread-per-request* model of async/await op een ThreadPool. In Node.js is er slechts één actieve JavaScript-executiedraad voor alle requests gecombineerd met de non-blocking Event Loop.

### Codevoorbeeld
```typescript
// Non-blocking: de event loop geeft ruimte tijdens het wachten op I/O
app.get('/events', async (req, res) => {
  const events = await prisma.event.findMany(); // Thread blijft beschikbaar
  res.json(events);
});
```
