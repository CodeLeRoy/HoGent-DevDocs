---
type: begrip
slug: "web-fonts"
titel: "Web Fonts (@font-face)"
beginletter: "W"
vak: "WEB1"
semester: "SEM1"
gerelateerde_vakken: ["Web 2", "UI Design"]
tags: ["css", "typography", "web-fonts"]
---

# Web Fonts (@font-face)

*De CSS-at-rule `@font-face` stelt webontwikkelaars in staat om externe lettertypebestanden (zoals WOFF of WOFF2) in te laden, zodat gebruikers lettertypes te zien krijgen die niet lokaal op hun computer zijn geïnstalleerd. Binnen `@font-face` koppel je een lettertypebestand aan een gekozen `font-family` en kenmerk je het specifieke gewicht (`font-weight`) of de stijl (`font-style`). Hierdoor voorkom je dat de browser een "gesynthetiseerde" (neppe) vette of schuine variant berekent.*

### Over de vakken heen
Het importeren en embedden van custom lettertypebestanden werkt conceptueel hetzelfde als resource-management van assets in native GUI-applicaties of game engines, waar lettertypebestanden als binaries worden meegeleverd en geregistreerd.

### Codevoorbeeld
```css
@font-face {
  font-family: 'Roboto';
  src: url('fonts/roboto-bold.woff') format('woff');
  font-weight: bold;
  font-style: normal;
}

body {
  font-family: 'Roboto', sans-serif;
}
```
