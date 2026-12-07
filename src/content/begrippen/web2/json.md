---
type: begrip
slug: "json"
titel: "JSON (JavaScript Object Notation)"
beginletter: "J"
vak: "WEB2"
semester: "SEM2"
gerelateerde_vakken: ["Backend Development", "C# Programmeren", "Databases"]
tags: ["data", "serialisatie", "formaten"]
---

# JSON (JavaScript Object Notation)

*Een universeel, leesbaar tekstformaat gebaseerd op de object literal-notatie van JavaScript, gebruikt voor dataopslag en gegevensuitwisseling. Met `JSON.stringify()` zet je data om naar tekst, en met `JSON.parse()` reconstrueer je het oorspronkelijke object.*

### Over de vakken heen
In C# gebruik je `System.Text.Json` of `Newtonsoft.Json` voor serialisatie en deserialisatie. In moderne databanken (PostgreSQL, SQL Server) bestaan speciale JSON-kolommen. JSON heeft XML grotendeels vervangen als de de-facto standaard voor API-communicatie tussen frontend en backend.

### Codevoorbeeld
```javascript
let student = { voornaam: "Jan", leeftijd: 20 };
let jsonTekst = JSON.stringify(student); // '{"voornaam":"Jan","leeftijd":20}'
let hersteldObject = JSON.parse(jsonTekst);
console.log(hersteldObject.voornaam); // "Jan"
```
