---
type: begrip
slug: "object-literal"
titel: "Object Literal"
beginletter: "O"
vak: "WEB2"
semester: "SEM2"
gerelateerde_vakken: ["C# Programmeren", "UML/ERD", "Web 3"]
tags: ["objecten", "datastructuren", "syntaxis"]
---

# Object Literal

*Een compacte syntaxis met accolades (`{ }`) om direct een JavaScript-object met key-value eigenschappen aan te maken zonder vooraf een klasse te hoeven definiëren. Binnen de cursus Web 2 fungeren deze als eenvoudige databags om gestructureerde gegevens te bundelen.*

### Over de vakken heen
In C# komt dit conceptueel overeen met anonieme types (`new { Voornaam = "Jan", Leeftijd = 20 }`) of DTO's (Data Transfer Objects). In UML stellen dit de individuele instanties voor in een objectendiagram.

### Codevoorbeeld
```javascript
let student = {
    voornaam: "Jan",
    familienaam: "Janssens",
    leeftijd: 20,
    adres: {
        gemeente: "Gent",
        postcode: "9000"
    }
};
console.log(student.adres.gemeente); // "Gent"
```
