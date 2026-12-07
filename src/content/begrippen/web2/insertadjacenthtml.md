---
type: begrip
slug: "insertadjacenthtml"
titel: "insertAdjacentHTML"
beginletter: "I"
vak: "WEB2"
semester: "SEM2"
gerelateerde_vakken: ["Web 1", "Web 3"]
tags: ["dom", "html", "performance", "methods"]
---

# insertAdjacentHTML

*Een DOM-methode waarmee je nieuwe HTML-code op een specifieke positie ten opzichte van een doelelement toevoegt (`beforebegin`, `afterbegin`, `beforeend` of `afterend`). In tegenstelling tot `innerHTML +=` blijven bestaande kind-elementen en hun event listeners intact.*

### Over de vakken heen
Dit is de performantere en veiligere opvolger van strings samenvoegen via `innerHTML +=`. Het lost het probleem op dat kind-elementen worden vernietigd en opnieuw aangemaakt, vergelijkbaar met gerichte `InsertAt`-operaties in geavanceerde lijstdatastructuren.

### Codevoorbeeld
```javascript
const lijst = document.querySelector("ul");
// Voegt een nieuw item achteraan toe zonder de bestaande <li>'s te vernietigen
lijst.insertAdjacentHTML("beforeend", "<li>Kaas</li>");
```
