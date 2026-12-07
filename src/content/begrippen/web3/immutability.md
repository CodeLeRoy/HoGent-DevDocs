---
type: begrip
slug: "immutability"
titel: "Immutabiliteit"
beginletter: "I"
vak: "WEB3"
semester: "SEM3"
gerelateerde_vakken: ["Algoritmen", "C#", "Web 2"]
tags: ["react", "javascript", "state", "functioneel"]
---

# Immutabiliteit

Immutabiliteit (onveranderlijkheid) betekent dat bestaande datastructuren en objecten na creatie nooit rechtstreeks gemuteerd worden, maar dat er bij wijzigingen altijd een nieuwe kopie wordt aangemaakt. In React is immutabiliteit van cruciaal belang omdat het render-mechanisme state-wijzigingen detecteert via referentievergelijking (`oldState === newState`). Wanneer een array of object direct gemuteerd wordt (bijvoorbeeld met `.push()`), blijft de geheugenreferentie gelijk en weigert React de interface opnieuw te renderen.

### Over de vakken heen
In **C#** zie je dit principe terug in `records`, `readonly struct` en LINQ-bewerkingen die altijd een nieuwe collectie retourneren in plaats van de oorspronkelijke lijst aan te passen. In functionele talen is immutabiliteit de standaard.

### Codevoorbeeld
```typescript
// FOUT (muterend): React herkent de update niet
// items.push(newItem); setItems(items);

// CORRECT (immutabel): nieuwe referentie met spread operator
setItems(prevItems => [...prevItems, newItem]);

// Immutabel updaten van geneste objecten
setUser(prevUser => ({
  ...prevUser,
  address: { ...prevUser.address, city: 'Gent' }
}));
```
