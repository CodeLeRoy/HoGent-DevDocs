---
type: error
slug: "web3-direct-state-mutation"
foutcode: "State update mutates existing reference (UI does not re-render)"
titel: "Directe mutatie van state-objecten of arrays"
vak: "WEB3"
semester: "SEM3"
gerelateerde_begrippen: ["immutability", "state"]
tags: ["react", "state", "immutability", "examenvalkuil"]
---

# State update mutates existing reference (UI does not re-render)

### Waarom gebeurt dit?
React controleert of een component opnieuw getekend moet worden via een oppervlakkige referentievergelijking (`oldState === newState`). Wanneer je muterende methodes gebruikt zoals `array.push()`, `splice()`, of direct eigenschappen toekent (`object.prop = 5`), blijft het geheugenadres van de array of het object identiek. React concludeert dat er niets veranderd is en slaat de render-fase over, waardoor de UI 'bevriest'.

### Hoe los je het meteen op?
Behandel state altijd als strikt read-only en gebruik de spread-operator (`...`) of niet-muterende arraymethodes (`map`, `filter`) om een nieuwe referentie te produceren.

```typescript
// ❌ FOUT: rechtstreekse mutatie van bestaande array/object
const handleAddGenre = (genre: string) => {
  movie.genres.push(genre);
  setMovie(movie); // Referentie is ongewijzigd: React rendert NIET
};

// ✅ GOED: maak altijd een nieuwe kopie met de spread operator
const handleAddGenre = (genre: string) => {
  setMovie(prevMovie => ({
    ...prevMovie,
    genres: [...prevMovie.genres, genre],
  }));
};
```
