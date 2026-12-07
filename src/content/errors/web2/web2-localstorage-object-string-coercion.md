---
type: error
slug: "web2-localstorage-object-string-coercion"
foutcode: "Opslag van '[object Object]' in Web Storage"
titel: "Objecten direct opslaan in Local Storage zonder JSON.stringify"
vak: "WEB2"
semester: "SEM2"
gerelateerde_begrippen: ["local-storage", "json"]
tags: ["storage", "json", "localstorage", "examenvalkuil"]
---

# Opslag van '[object Object]' in Web Storage

### Waarom gebeurt dit?
`localStorage.setItem(key, value)` accepteert uitsluitend strings als waarde. Als je een JavaScript-object of -array rechtstreeks doorgeeft zonder het eerst te serialiseren, converteert de browser het object via zijn standaard `.toString()`-methode. Hierdoor belandt letterlijk de waardeloze tekst `"[object Object]"` in de storage. Bij het uitlezen met `getItem()` kun je de oorspronkelijke eigenschappen nooit meer reconstrueren.

### Hoe los je het meteen op?
Serialiseer complexe objecten en arrays altijd met `JSON.stringify()` vóór opslag, en reconstrueer ze bij het inlezen met `JSON.parse()`.

```javascript
const instellingen = { thema: "donker", score: 100 };

// ❌ FOUT: Slaat "[object Object]" op in de browseropslag
localStorage.setItem("app.settings", instellingen);

// ✅ GOED: Omzetten naar JSON-string bij bewaren en parsen bij ophalen
localStorage.setItem("app.settings", JSON.stringify(instellingen));

let hersteld = JSON.parse(localStorage.getItem("app.settings"));
console.log(hersteld.thema); // "donker"
```
