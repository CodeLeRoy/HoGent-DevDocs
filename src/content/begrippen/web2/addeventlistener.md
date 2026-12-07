---
type: begrip
slug: "addeventlistener"
titel: "addEventListener"
beginletter: "A"
vak: "WEB2"
semester: "SEM2"
gerelateerde_vakken: ["Web 1", "Web 3", "C# Programmeren"]
tags: ["events", "dom", "interactiviteit", "methods"]
---

# addEventListener

*Een ingebouwde browserfunctie waarmee je een stuk JavaScript-code koppelt aan een specifieke gebeurtenis op een DOM-element. Zodra die gebeurtenis zich voordoet, voert de browser automatisch de opgegeven callbackfunctie uit. Hierbij worden achter de functienaam geen ronde haakjes geplaatst om vroegtijdige uitvoering te vermijden.*

### Over de vakken heen
In C# (desktop/WPF of WinForms) komt dit exact overeen met het abonneren op een `Event` via delegates (`button.Click += OnButtonClick;`). In Web 1 zag je reeds inline event-attributen in HTML (zoals `onclick`), maar `addEventListener` scheidt het gedrag volledig van de structuur. In TypeScript en moderne frameworks (zoals Angular of React) vormt dit de kern van event handling via event bindings.

### Codevoorbeeld
```javascript
const knop = document.querySelector("#btnVerzend");
const verwerkKlik = () => {
    console.log("Er is op de knop geklikt!");
};

knop.addEventListener("click", verwerkKlik);
```
