---
type: begrip
slug: "unicode-utf8"
titel: "Unicode en UTF-8"
beginletter: "U"
vak: "DW1"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis", "Web Development", "Databasebeheer"]
tags: ["encodings", "talstelsels", "standaarden"]
---

# Unicode en UTF-8

*Unicode is de universele standaard die aan elk karakter, symbool en emoji ter wereld een uniek codenummer (code point) toekent. UTF-8 is de variabele byte-codering van Unicode die 1 tot 4 bytes per karakter gebruikt en achterwaarts compatibel is met 7-bit ASCII.*

### Over de vakken heen
In **HTML/Web Development** staat op de allereerste regel van elk document verplicht `<meta charset="UTF-8">` om vreemde tekens (zoals 'é' of 'ç') correct te tonen. In **C#** worden strings intern in het geheugen als UTF-16 gerepresenteerd, maar over het netwerk (JSON API's) vrijwel altijd als UTF-8 verzonden.

### Codevoorbeeld
```html
<!-- Web Development: Verplichte UTF-8 declaratie -->
<!DOCTYPE html>
<html lang="nl">
<head>
    <meta charset="UTF-8">
    <title>DevDocs</title>
</head>
```
