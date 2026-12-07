---
type: begrip
slug: "semantic-html"
titel: "Semantic HTML"
beginletter: "S"
vak: "WEB1"
semester: "SEM1"
gerelateerde_vakken: ["Web 2", "Toegankelijkheid & SEO"]
tags: ["html", "semantics", "accessibility"]
---

# Semantic HTML

*Semantische HTML houdt in dat tags worden gekozen op basis van de betekenis en de rol van de inhoud, in plaats van hoe het er visueel uitziet. Voorbeelden zijn `<article>`, `<section>`, `<nav>`, `<aside>` en `<time>` in plaats van generieke `<div>`-elementen. Dit verbetert de toegankelijkheid voor schermlezers en zorgt dat zoekmachines de inhoud accuraat kunnen indexeren.*

### Over de vakken heen
Semantiek in HTML is vergelijkbaar met sterke typering en betekenisvolle naamgeving in talen zoals C# of SQL: je gebruikt specifieke datatypes en entiteiten in plaats van alles generiek als `object` of `string` te modelleren.

### Codevoorbeeld
```html
<article>
  <header>
    <h2>Release Notities</h2>
    <p>Gepubliceerd op <time datetime="2026-11-24">24 november 2026</time></p>
  </header>
  <section>
    <p>Inhoud van het artikel...</p>
  </section>
</article>
```
