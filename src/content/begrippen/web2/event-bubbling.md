---
type: begrip
slug: "event-bubbling"
titel: "Event Bubbling"
beginletter: "E"
vak: "WEB2"
semester: "SEM2"
gerelateerde_vakken: ["Web 3", "Desktop GUI Programming"]
tags: ["events", "dom", "architectuur"]
---

# Event Bubbling

*Het mechanisme waarbij een gebeurtenis die ontstaat op een specifiek DOM-element, na elkaar omhoog 'borrelt' doorheen al zijn voorouder-elementen (ancestors) in de DOM-boom. Hierdoor kunnen voorouder-elementen ook reageren op gebeurtenissen van hun kinderen.*

### Over de vakken heen
In WPF (C#) staat dit bekend als "Routed Events" met het routing-mechanisme `Bubble`. Het stelt je in staat om *event delegation* toe te passen: één listener registreren op een lijst (`<ul>`) in plaats van listeners op tientallen dynamische lijstitems (`<li>`).

### Codevoorbeeld
```javascript
const lijst = document.querySelector("#ingrediëntenLijst");

lijst.addEventListener("click", (event) => {
    // event.target is het element waarop effectief geklikt werd (bv. de <li>)
    event.target.classList.add("geselecteerd");
});
```
