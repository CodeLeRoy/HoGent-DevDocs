---
type: begrip
slug: "time-element"
titel: "Time Element"
beginletter: "T"
vak: "WEB1"
semester: "SEM1"
gerelateerde_vakken: ["Web 2", "Databases"]
tags: ["html", "semantics", "metadata"]
---

# Time Element

*Het `<time>`-element markeert een datum of tijdstip op een manier die zowel begrijpelijk is voor mensen als ondubbelzinnig leesbaar voor machines. Via het verplichte of aanbevolen `datetime`-attribuut wordt de datum vastgelegd in een gestandaardiseerd ISO-formaat (jaar, maand, dag, optionele 24-uurs tijd en tijdzone). Dit stelt browsers en zoekmachines in staat om data correct te parseren voor agenda's of zoekresultaten.*

### Over de vakken heen
De indeling van het `datetime`-attribuut sluit direct aan bij de ISO 8601 standaard voor datumopslag in SQL (`DATETIME`, `TIMESTAMP`) en datumobjecten in programmeertalen zoals `DateTime` in C# of `Date` in JavaScript/TypeScript.

### Codevoorbeeld
```html
<p>De conferentie start op 
  <time datetime="2026-09-15 09:00+0200">15 september om 9u</time>.
</p>
```
