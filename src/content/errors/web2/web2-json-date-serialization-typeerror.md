---
type: error
slug: "web2-json-date-serialization-typeerror"
foutcode: "TypeError: object.geboortedatum.getFullYear is not a function"
titel: "Verlies van het Date-type na JSON.stringify en JSON.parse"
vak: "WEB2"
semester: "SEM2"
gerelateerde_begrippen: ["json", "date-object"]
tags: ["json", "dates", "serialisatie", "exceptions"]
---

# TypeError: object.geboortedatum.getFullYear is not a function

### Waarom gebeurt dit?
Het JSON-formaat kent geen ingebouwd datatype voor datums. Wanneer een JavaScript-object met een `Date`-instantie wordt omgezet via `JSON.stringify()`, converteert hij de datum automatisch naar een platte ISO-8601 tekststring (bv. `"1993-12-31T00:00:00.000Z"`). Bij reconstructie met `JSON.parse()` blijft dit veld een pure `string` en wordt het niet automatisch opnieuw een `Date`-object, waardoor methoden zoals `.getFullYear()` niet meer bestaan en crashen.

### Hoe los je het meteen op?
Zet na het parsen van de JSON-tekst de teruggezette datumstring handmatig opnieuw om naar een echte `new Date(datumString)`-instantie.

```javascript
let origineel = {
    naam: "Jan",
    geboortedatum: new Date("1993-12-31")
};

let jsonTekst = JSON.stringify(origineel);
let kopie = JSON.parse(jsonTekst);

// ❌ FOUT: kopie.geboortedatum is een string, geen Date-object!
// kopie.geboortedatum.getFullYear(); // Crasht met TypeError!

// ✅ GOED: Expliciet heropbouwen als Date-object
kopie.geboortedatum = new Date(kopie.geboortedatum);
console.log(kopie.geboortedatum.getFullYear()); // 1993
```
