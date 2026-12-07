---
type: begrip
slug: "typeof-operator"
titel: "typeof"
beginletter: "T"
vak: "WEB2"
semester: "SEM2"
gerelateerde_vakken: ["C# Programmeren", "TypeScript"]
tags: ["datatypes", "operators", "types"]
---

# typeof

*Een ingebouwde operator die een string teruggeeft met de naam van het primitieve type van een variabele of expressie (zoals `"string"`, `"number"`, `"boolean"`, `"object"` of `"function"`). Omdat JavaScript dynamisch getypeerd is, helpt `typeof` om run-time typecontroles uit te voeren.*

### Over de vakken heen
In C# gebruik je `variable.GetType()` of `typeof(Type)` voor reflectie. In TypeScript breidt `typeof` zich uit naar compile-time type querying. Een bekende eigenaardigheid in JavaScript is dat `typeof null` historisch gezien `"object"` oplevert.

### Codevoorbeeld
```javascript
console.log(typeof 42);           // "number"
console.log(typeof "HoGent");      // "string"
console.log(typeof (() => {}));    // "function"
console.log(typeof { a: 1 });      // "object"
```
