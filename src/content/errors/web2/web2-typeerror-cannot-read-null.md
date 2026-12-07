---
type: error
slug: "web2-typeerror-cannot-read-null"
foutcode: "TypeError: Cannot read properties of null (reading 'addEventListener')"
titel: "DOM-manipulatie vóór het 'window load'-event"
vak: "WEB2"
semester: "SEM2"
gerelateerde_begrippen: ["window-load-event", "addeventlistener", "dom-tree"]
tags: ["dom", "lifecycle", "exceptions", "setup"]
---

# TypeError: Cannot read properties of null (reading 'addEventListener')

### Waarom gebeurt dit?
De browser voert een gekoppeld JavaScript-bestand meteen uit op het moment dat hij de `<script>`-tag tegenkomt. Als je code buiten een functie staat en elementen probeert te selecteren met `document.querySelector` of `document.getElementById` voordat de browser de onderliggende HTML-elementen heeft ontleed, bestaat die DOM-node nog niet in het geheugen. De selector retourneert dan `null`, waardoor elke aanroep van methoden zoals `.addEventListener` of properties zoals `.textContent` crasht met een `TypeError`.

### Hoe los je het meteen op?
Plaats alle initialisatiecode, elementselecties en event-koppelingen verplicht in een `setup`-functie en registreer deze op het `window load`-event.

```javascript
// ❌ FOUT: Voert direct uit vóór de DOM-tree compleet is opgebouwd
const knop = document.querySelector("#btnStart");
knop.addEventListener("click", startSpel); // Crasht: knop is null!

// ✅ GOED: Wacht tot het 'load'-event van window afvuurt
const setup = () => {
    const knop = document.querySelector("#btnStart");
    knop.addEventListener("click", startSpel);
};

window.addEventListener("load", setup);
```
