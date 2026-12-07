---
type: begrip
slug: "window-load-event"
titel: "window load event"
beginletter: "W"
vak: "WEB2"
semester: "SEM2"
gerelateerde_vakken: ["Web 1", "Web 3"]
tags: ["events", "initialisatie", "dom", "architectuur"]
---

# window load event

*Een gebeurtenis die afgaat wanneer de volledige webpagina inclusief alle afhankelijke resources (zoals afbeeldingen en stylesheets) en de DOM-tree compleet zijn ingeladen. Binnen Web 2 koppelen we hieraan altijd een `setup`-functie als officieel startpunt van het programma.*

### Over de vakken heen
In C# desktopframeworks komt dit overeen met het `Window_Loaded`- of `Form_Load`-event. Het garandeert dat JavaScript geen DOM-elementen aanspreekt die nog niet door de browser-engine zijn opgebouwd in het geheugen.

### Codevoorbeeld
```javascript
const setup = () => {
    // Veilige initialisatie: DOM is 100% klaar
    const knop = document.querySelector("#btnStart");
    knop.addEventListener("click", startSpel);
};

window.addEventListener("load", setup);
```
