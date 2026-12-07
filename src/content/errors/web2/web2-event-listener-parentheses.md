---
type: error
slug: "web2-event-listener-parentheses"
foutcode: "Silent Execution Bug / Callback onmiddellijk uitgevoerd"
titel: "Ronde haakjes achter callbackfunctie in addEventListener"
vak: "WEB2"
semester: "SEM2"
gerelateerde_begrippen: ["addeventlistener", "arrow-function"]
tags: ["events", "debugging", "examenvalkuil"]
---

# Silent Execution Bug / Callback onmiddellijk uitgevoerd

### Waarom gebeurt dit?
Wanneer je ronde haakjes `()` achter de naam van een callbackfunctie zet bij `addEventListener`, roep je de functie **meteen** aan tijdens het registreren van de listener. De returnwaarde van die functie (vaak `undefined`) wordt vervolgens als callback doorgegeven. Hierdoor voert de code direct uit bij het inladen, maar gebeurt er daarna helemaal niets meer wanneer de gebruiker effectief op het element klikt. Er verschijnt geen foutmelding in de console.

### Hoe los je het meteen op?
Geef uitsluitend de functienaam (de functiereferentie) door als argument, **zonder** ronde haakjes.

```javascript
const verwerkKlik = () => {
    console.log("Geklikt!");
};

// ❌ FOUT: Functie wordt direct aangeroepen bij setup, klik doet niks
knop.addEventListener("click", verwerkKlik());

// ✅ GOED: Enkel de referentie doorgeven
knop.addEventListener("click", verwerkKlik);
```
