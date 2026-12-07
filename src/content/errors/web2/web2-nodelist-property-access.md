---
type: error
slug: "web2-nodelist-property-access"
foutcode: "Silent Failure / Undefined property op NodeList"
titel: "Eigenschappen instellen op een verzameling in plaats van individuele elementen"
vak: "WEB2"
semester: "SEM2"
gerelateerde_begrippen: ["nodelist", "queryselector-queryselectorall", "textcontent"]
tags: ["dom", "nodelist", "arrays", "examenvalkuil"]
---

# Silent Failure / Undefined property op NodeList

### Waarom gebeurt dit?
Methoden zoals `document.querySelectorAll()`, `document.getElementsByClassName()` of `element.children` retourneren een verzameling van elementen (een `NodeList` of `HTMLCollection`), zelfs als er slechts één of nul elementen overeenkomen. Een `NodeList` heeft zelf geen eigenschappen zoals `.textContent`, `.value`, `.style` of `.classList`. Wanneer je deze direct aanspreekt op de lijst, falen de wijzigingen geruisloos of levert het uitlezen `undefined` op.

### Hoe los je het meteen op?
Gebruik `document.querySelector()` als je één specifiek element zoekt. Heb je meerdere elementen geselecteerd via `querySelectorAll()` of `getElementsByClassName()`, loop er dan doorheen met een `for`-lus en een indexnotatie `[i]`.

```javascript
// ❌ FOUT: 'paragrafen' is een collectie, geen individueel DOM-element
const paragrafen = document.querySelectorAll(".boodschap");
paragrafen.textContent = "Nieuwe tekst"; // Doet helemaal niets!

// ✅ GOED: Overloop elk element individueel met een for-lus
const paragrafen = document.querySelectorAll(".boodschap");
for (let i = 0; i < paragrafen.length; i++) {
    paragrafen[i].textContent = "Nieuwe tekst";
}
```
