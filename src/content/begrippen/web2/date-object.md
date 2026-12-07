---
type: begrip
slug: "date-object"
titel: "Date"
beginletter: "D"
vak: "WEB2"
semester: "SEM2"
gerelateerde_vakken: ["C# Programmeren", "SQL", "Web 3"]
tags: ["datatypes", "objecten", "tijd"]
---

# Date

*Een ingebouwd JavaScript-object dat een specifiek moment in de tijd (datum en tijd) voorstelt. Het biedt methoden om tijdscomponenten zoals jaar, maand en uren individueel op te vragen of aan te passen.*

### Over de vakken heen
Komt overeen met `DateTime` in C# en `DATETIME` / `TIMESTAMP` in SQL. Een berucht verschil is dat JavaScript-maanden 0-geïndexeerd zijn (januari = 0, december = 11), terwijl datumbibliotheken in andere talen meestal met maand 1 tot 12 werken.

### Codevoorbeeld
```javascript
let nu = new Date();
console.log(nu.getFullYear()); // bv. 2026
console.log(nu.toISOString()); // ISO 8601 string, bv. "2026-11-24T09:28:00.000Z"
```
