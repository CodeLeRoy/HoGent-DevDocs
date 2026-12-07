---
type: error
slug: "web3-missing-key-prop"
foutcode: "Warning: Each child in a list should have a unique \"key\" prop."
titel: "Ontbrekende of onstabiele key in gerenderde lijst"
vak: "WEB3"
semester: "SEM3"
gerelateerde_begrippen: ["key-prop", "jsx"]
tags: ["react", "rendering", "lists", "reconciliation"]
---

# Warning: Each child in a list should have a unique "key" prop.

### Waarom gebeurt dit?
Wanneer je met `map()` een verzameling data omzet naar JSX-elementen, heeft React een unieke identifier nodig op het buitenste element van iedere iteratie. Zonder stabiele `key` kan het *reconciliation*-algoritme van React niet bepalen welk item is toegevoegd, verwijderd of verschoven. Het gebruiken van de array-index (`key={index}`) of `Math.random()` veroorzaakt subtiele bugs waarbij formulierinvoer of focus op de verkeerde rij blijft hangen na het sorteren of filteren.

### Hoe los je het meteen op?
Ken aan het buitenste JSX-element binnen de `map()`-callback altijd een persistente, unieke identificatie toe uit het datamodel (zoals een databank-id).

```typescript
// ❌ FOUT: ontbrekende key of array-index als sleutel
<ul>
  {movies.map((movie, index) => (
    <li key={index}>{movie.title}</li>
  ))}
</ul>

// ✅ GOED: unieke, stabiele id van het record als key
<ul>
  {movies.map((movie) => (
    <li key={movie.id}>{movie.title}</li>
  ))}
</ul>
```
