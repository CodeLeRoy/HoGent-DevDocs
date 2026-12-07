---
type: begrip
slug: "media-queries"
titel: "Media Queries"
beginletter: "M"
vak: "WEB1"
semester: "SEM1"
gerelateerde_vakken: ["Web 2", "Mobile Development"]
tags: ["css", "responsive-design"]
---

# Media Queries

*Media queries stellen ontwikkelaars in staat om CSS-regels selectief toe te passen op basis van de eigenschappen van het afspeelapparaat, zoals de schermbreedte of schermresolutie. Ze vormen de technische pijler van responsive webdesign door afwijkende stijlen te laden voor mobiele telefoons, tablets en desktops. Een typische query gebruikt condities zoals `@media (min-width: 768px)`.*

### Over de vakken heen
Media queries representeren conditionele logica op declaratief CSS-niveau (vergelijkbaar met `if-else` constructies in programmeertalen zoals C# of JavaScript), maar dan geëvalueerd door de render-engine van de client runtime.

### Codevoorbeeld
```css
/* Standaard mobiele weergave */
.sidebar {
  width: 100%;
}

/* Desktop weergave */
@media (min-width: 768px) {
  .sidebar {
    width: 30%;
    float: left;
  }
}
```
