---
type: begrip
slug: "custom-attribuut"
titel: "Custom Attribuut (data-*)"
beginletter: "C"
vak: "WEB2"
semester: "SEM2"
gerelateerde_vakken: ["Web 1", "Web 3", "UML/ERD"]
tags: ["dom", "html5", "data", "attributen"]
---

# Custom Attribuut (data-*)

*Een door de ontwikkelaar zelf gedefinieerd HTML-attribuut waarvan de naam verplicht begint met `data-`. Het stelt je in staat om extra applicatiedata (zoals databank-ID's of array-indices) rechtstreeks aan een DOM-element te koppelen.*

### Over de vakken heen
In databanken en ERD's heeft elke entiteit een primary key (PK). Omdat je het HTML `id`-attribuut niet mag dupliceren op een pagina, gebruik je `data-id` of `data-index` om de koppeling te leggen tussen de relationele data (of JavaScript-objecten) en het visuele interface-element.

### Codevoorbeeld
```html
<button class="btnWis" data-persoon-id="36731">Verwijder</button>
```
```javascript
const knop = document.querySelector(".btnWis");
let id = knop.getAttribute("data-persoon-id"); // "36731" (altijd een string!)
```
