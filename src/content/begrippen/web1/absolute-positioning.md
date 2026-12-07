---
type: begrip
slug: "absolute-positioning"
titel: "Absolute Positioning"
beginletter: "A"
vak: "WEB1"
semester: "SEM1"
gerelateerde_vakken: ["Web 2", "User Experience"]
tags: ["css", "layout", "positioning"]
---

# Absolute Positioning

*Absolute positioning haalt een HTML-element volledig uit de normale documentstroom en plaatst het exact op de opgegeven coördinaten. Het element richt zich hierbij op het dichtstbijzijnde voorouder-element met een andere positionering dan static, of anders op het browservenster zelf. Andere elementen op de pagina gedragen zich alsof het absoluut gepositioneerde element niet bestaat.*

### Over de vakken heen
In tegenstelling tot componentgebaseerde UI-frameworks of relationele datastructuren (zoals UML of SQL) waarbij volgorde en relaties dynamisch vloeien, dwingt absolute positionering een vaste x/y-coördinaat af, vergelijkbaar met canvas-gebaseerd tekenen of absolute coördinaten in desktop GUI-designers.

### Codevoorbeeld
```css
.card {
  position: relative;
}

.badge {
  position: absolute;
  top: 10px;
  right: 10px;
}
```
