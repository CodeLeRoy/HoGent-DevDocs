---
type: begrip
slug: "discriminated-union"
titel: "Discriminated Union"
beginletter: "D"
vak: "WEB3"
semester: "SEM3"
gerelateerde_vakken: ["C#", "Algoritmen & Datastructuren"]
tags: ["typescript", "type-safety", "patronen"]
---

# Discriminated Union

Een Discriminated Union (ook wel getagde union genoemd) is een TypeScript-typepatroon waarbij meerdere objecttypes worden gecombineerd die allemaal één gemeenschappelijke eigenschap met een letterlijke waarde (de discriminator) bezitten. Door deze eigenschap te controleren met een `switch` of `if`, kan de compiler het type in elke tak waterdicht vernauwen. Dit patroon wordt in de cursus intensief gebruikt om UI-toestanden zoals loading, success en error te modelleren.

### Over de vakken heen
In **C#** gebruik je hiervoor *pattern matching* op abstracte basisklassen of records (bijvoorbeeld via `switch (result)` met type patterns). In functionele programmeertalen staat dit bekend als *Algebraic Data Types (ADT)*.

### Codevoorbeeld
```typescript
type AsyncState<T> =
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; message: string };

function renderUI<T>(state: AsyncState<T>) {
  switch (state.status) {
    case 'loading': return 'Laden...';
    case 'error': return `Fout: ${state.message}`;
    case 'success': return `Data: ${JSON.stringify(state.data)}`;
  }
}
```
