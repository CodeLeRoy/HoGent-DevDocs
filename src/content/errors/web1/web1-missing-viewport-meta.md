---
type: error
slug: "web1-missing-viewport-meta"
foutcode: "Mobile media queries ignored / Default 980px desktop zoom-out"
titel: "Ontbrekende Viewport Meta Tag op mobiele toestellen"
vak: "WEB1"
semester: "SEM1"
gerelateerde_begrippen: ["viewport-meta-tag", "media-queries", "responsive-web-design"]
tags: ["html", "responsive", "viewport", "mobile"]
---

# Mobile media queries ignored / Default 980px desktop zoom-out

### Waarom gebeurt dit?
Zonder instructies bootsen mobiele browsers een breed computerscherm na (meestal rond 980 pixels breed) en zoomen vervolgens volledig uit. Hierdoor worden media queries met condities zoals `@media (max-width: 600px)` niet geactiveerd op fysieke smartphones.

### Hoe los je het meteen op?
Voeg altijd de viewport meta-tag toe als direct kind van het `<head>`-element.

```html
<!-- ❌ FOUT: Geen viewport configuratie in <head> -->
<head>
  <meta charset="utf-8">
  <title>Mijn Pagina</title>
</head>

<!-- ✅ GOED: Virtuele viewport afgestemd op apparaatbreedte -->
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Mijn Pagina</title>
</head>
```
