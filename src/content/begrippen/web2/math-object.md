---
type: begrip
slug: "math-object"
titel: "Math (random, floor, ceil, round)"
beginletter: "M"
vak: "WEB2"
semester: "SEM2"
gerelateerde_vakken: ["C# Programmeren", "Java"]
tags: ["numbers", "wiskunde", "ingebouwde-objecten"]
---

# Math (random, floor, ceil, round)

*Een ingebouwd object dat wiskundige constanten en functies bevat voor afrondingen en toevalsgetallen. `Math.random()` genereert een kommagetal in het interval `[0, 1[`, terwijl `floor` (naar beneden), `ceil` (naar boven) en `round` (wiskundig) instaan voor gehele afrondingen.*

### Over de vakken heen
Komt rechtstreeks overeen met de statische klasse `System.Math` in C# en `java.lang.Math` in Java. Om een eerlijke dobbelsteenworp te simuleren, combineer je `Math.floor(Math.random() * 6) + 1`.

### Codevoorbeeld
```javascript
// Genereer een willekeurig geheel getal tussen 1 en 10
let willekeurig = Math.floor(Math.random() * 10) + 1;
```
