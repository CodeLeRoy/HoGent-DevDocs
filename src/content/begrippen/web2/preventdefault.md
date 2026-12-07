---
type: begrip
slug: "preventdefault"
titel: "preventDefault"
beginletter: "P"
vak: "WEB2"
semester: "SEM2"
gerelateerde_vakken: ["Web 1", "Web 3"]
tags: ["events", "formulieren", "interactiviteit"]
---

# preventDefault

*Een methode van het event-object waarmee je de standaardactie die de browser normaal bij die gebeurtenis uitvoert, annuleert. Dit wordt vaak gebruikt om te voorkomen dat een formulier meteen verzendt of een hyperlink naar een nieuwe pagina navigeert.*

### Over de vakken heen
In C# Windows Forms / WPF vind je dit terug als `e.Cancel = true` in event argumenten. In moderne webapplicaties (Single Page Applications) is `preventDefault` cruciaal om pagina-reloads bij formulierinzendingen tegen te houden zodat JavaScript de validatie en verzending kan overnemen.

### Codevoorbeeld
```javascript
const link = document.querySelector("#spinKnop");
link.addEventListener("click", (event) => {
    event.preventDefault(); // Voorkomt dat de hyperlink naar boven scrollt of navigeert
    console.log("Spinnen maar!");
});
```
