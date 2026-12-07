---
type: error
slug: "web2-input-value-string-concatenation"
foutcode: "Onbedoelde string-concatenatie i.p.v. numerieke optelling"
titel: "Niet-geparste .value van numerieke invoervelden"
vak: "WEB2"
semester: "SEM2"
gerelateerde_begrippen: ["value-property", "number-parseint-parsefloat"]
tags: ["formulieren", "conversie", "datatypes"]
---

# Onbedoelde string-concatenatie i.p.v. numerieke optelling

### Waarom gebeurt dit?
De `.value`-property van elk HTML `<input>`-element levert in JavaScript **altijd een waarde van het type `string`** op. Zelfs als het veld in HTML is gedefinieerd als `<input type="number">`, blijft de uitgelezen waarde een string (bv. `"5"`). Als je hier vervolgens de `+`-operator op toepast, plakt JavaScript de teksten aan elkaar (bv. `"5" + 2` wordt `"52"`) in plaats van de getallen wiskundig op te tellen.

### Hoe los je het meteen op?
Parseer de stringwaarde altijd expliciet naar een getal met `Number.parseInt(waarde, 10)` voor gehele getallen (vergeet het talstelsel radix 10 niet) of `Number.parseFloat(waarde)` voor kommagetallen.

```javascript
const txtAantal = document.querySelector("#txtAantal");

// ❌ FOUT: String + Number resulteert in concatenatie ("5" + 1 = "51")
let totaal = txtAantal.value + 1;

// ✅ GOED: Expliciet parsen naar een numeriek type met radix 10
let aantal = Number.parseInt(txtAantal.value, 10);
let totaal = aantal + 1; // 6
```
