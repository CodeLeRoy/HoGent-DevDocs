---
type: error
slug: "web1-synthesized-fake-fonts"
foutcode: "Browser synthesizing distorted faux bold or faux italic fonts"
titel: "Vervormde weergave door browser-gesynthetiseerde bold of italic"
vak: "WEB1"
semester: "SEM1"
gerelateerde_begrippen: ["web-fonts"]
tags: ["css", "typography", "web-fonts"]
---

# Browser synthesizing distorted faux bold or faux italic fonts

### Waarom gebeurt dit?
Wanneer een extern lettertype wordt ingeladen via `@font-face` voor alleen het normale gewicht (`font-weight: normal`), maar de HTML bevat `<strong>` of `font-weight: bold`, ontbreekt het bijbehorende vette font-bestand. De browser berekent dan zelf een kunstmatige vette contour ("synthesized bold"), wat resulteert in onzuivere, wazige letters.

### Hoe los je het meteen op?
Koppel voor elk gewicht en elke stijl een afzonderlijke `@font-face` regel aan dezelfde `font-family` naam, met de correcte `font-weight` en `font-style`.

```css
/* ❌ FOUT: Enkel normaal gewicht gedefinieerd; bold wordt lelijk gesynthetiseerd */
@font-face {
  font-family: 'Roboto';
  src: url('fonts/roboto-regular.woff') format('woff');
}

/* ✅ GOED: Echte bold variant gekoppeld onder dezelfde font-family */
@font-face {
  font-family: 'Roboto';
  src: url('fonts/roboto-regular.woff') format('woff');
  font-weight: normal;
  font-style: normal;
}

@font-face {
  font-family: 'Roboto';
  src: url('fonts/roboto-bold.woff') format('woff');
  font-weight: bold;
  font-style: normal;
}
```
