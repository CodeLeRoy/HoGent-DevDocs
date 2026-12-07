---
type: begrip
slug: "position"
titel: "Position"
beginletter: "P"
vak: "WEB1"
semester: "SEM1"
gerelateerde_vakken: ["Web 2"]
tags: ["css", "positioning", "layout"]
---

# Position

*De CSS-eigenschap `position` legt vast welk positioneringsalgoritme voor een element wordt gehanteerd. De vier basiswaarden zijn `static` (standaardstroom), `relative` (verschoven t.o.v. eigen normale plek), `absolute` (geplaatst t.o.v. gepositioneerde voorouder) en `fixed` (gefixeerd aan het venster tijdens scrollen). Pas wanneer een positie anders dan `static` is ingesteld, hebben eigenschappen zoals `top`, `bottom`, `left`, `right` en `z-index` effect.*

### Over de vakken heen
Positionering regelt de transformatiematrix van de render-boom. In grafische engines of 2D game loops (zoals in C# MonoGame/Unity) werkt dit identiek via lokale versus globale transformatie-coördinaten.

### Codevoorbeeld
```css
.sticky-nav {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
}
```
