---
type: error
slug: "web3-headers-already-sent"
foutcode: "Error [ERR_HTTP_HEADERS_SENT]: Cannot set headers after they are sent to the client"
titel: "Dubbele response verstuurd in Express middleware of controller"
vak: "WEB3"
semester: "SEM3"
gerelateerde_begrippen: ["middleware", "error-handling-middleware", "app-error"]
tags: ["express", "node", "runtime-error", "http-response"]
---

# Error [ERR_HTTP_HEADERS_SENT]: Cannot set headers after they are sent to the client

### Waarom gebeurt dit?
In Express mag je per inkomend HTTP-request exact één response terugsturen naar de client. Deze fout ontstaat wanneer code na een aanroep zoals `res.status(400).json(...)` gewoon blijft doorlopen. Express probeert vervolgens verderop in dezelfde handler nogmaals een response te sturen of roept `next()` aan, waardoor de server headers probeert te schrijven naar een reeds afgesloten HTTP-verbinding.

### Hoe los je het meteen op?
Voeg altijd direct een `return` toe vóór of na het versturen van een vroege response, zodat de JavaScript-functie onmiddellijk stopt.

```typescript
// ❌ FOUT: code loopt door na de if en stuurt twee responses
app.post('/api/events', (req, res, next) => {
  if (!req.body.title) {
    res.status(400).json({ message: 'Titel is verplicht' });
  }
  // Deze regel crasht de applicatie als de titel ontbrak:
  res.status(201).json({ message: 'Aangemaakt' });
});

// ✅ GOED: return stopt verdere executie direct
app.post('/api/events', (req, res, next) => {
  if (!req.body.title) {
    res.status(400).json({ message: 'Titel is verplicht' });
    return;
  }
  res.status(201).json({ message: 'Aangemaakt' });
});
```
