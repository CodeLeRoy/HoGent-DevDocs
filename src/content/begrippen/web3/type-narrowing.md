---
type: begrip
slug: "type-narrowing"
titel: "Type Narrowing"
beginletter: "T"
vak: "WEB3"
semester: "SEM3"
gerelateerde_vakken: ["C#", "Programmeren"]
tags: ["typescript", "type-safety", "type-guards"]
---

# Type Narrowing

Type Narrowing is het proces waarbij TypeScript een breed type (zoals `string | number` of `unknown`) binnen een specifiek codeblok verfijnt naar een nauwkeuriger type. Dit gebeurt op basis van logische controles zoals `typeof`, de `in`-operator of custom type guards (`waarde is Type`). Zodra een type versmald is, staat TypeScript toe dat je eigenschappen en methoden aanspreekt die alleen op dat specifieke subtype bestaan.

### Over de vakken heen
In **C#** komt dit overeen met *type pattern matching* of het gebruik van het `is`-sleutelwoord (bijvoorbeeld `if (obj is Film film)`), waarbij de compiler binnen het if-blok garandeert dat `film` van het type `Film` is zonder expliciete typecast.

### Codevoorbeeld
```typescript
// Type guard functie voor runtime controle
function isFilm(waarde: unknown): waarde is Film {
  return (
    typeof waarde === 'object' &&
    waarde !== null &&
    'id' in waarde &&
    'title' in waarde
  );
}

function processData(input: unknown) {
  if (isFilm(input)) {
    console.log(input.title); // TypeScript weet nu 100% zeker dat input een Film is
  }
}
```
