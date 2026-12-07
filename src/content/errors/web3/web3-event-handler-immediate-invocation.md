---
type: error
slug: "web3-event-handler-immediate-invocation"
foutcode: "Too many re-renders. React limits the number of renders to prevent an infinite loop."
titel: "Event handler onmiddellijk uitgevoerd tijdens render in plaats van doorgegeven"
vak: "WEB3"
semester: "SEM3"
gerelateerde_begrippen: ["state", "props", "jsx"]
tags: ["react", "events", "infinite-loop", "examenvalkuil"]
---

# Too many re-renders. React limits the number of renders to prevent an infinite loop.

### Waarom gebeurt dit?
In JSX verwacht een event listener zoals `onClick` een functiereferentie die pas uitgevoerd moet worden wanneer de gebruiker effectief klikt. Als je ronde haakjes achter de functienaam zet (bijv. `onClick={setCount(count + 1)}`), voert JavaScript die functie onmiddellijk uit tijdens de render-fase. De state verandert direct, wat onmiddellijk een nieuwe render triggert, die de functie opnieuw uitvoert, wat resulteert in een oneindige lus.

### Hoe los je het meteen op?
Geef de functienaam zonder ronde haakjes door, of wikkel de aanroep in een anonieme inline arrow-functie als er argumenten moeten worden meegegeven.

```typescript
// ❌ FOUT: functie wordt tijdens het renderen al uitgevoerd
<button onClick={handleDelete(movie.id)}>Verwijder</button>

// ✅ GOED: inline pijlfunctie geeft een callback door die wacht op een klik
<button onClick={() => handleDelete(movie.id)}>Verwijder</button>

// ✅ GOED: als er geen argumenten nodig zijn, geef je puur de referentie door
<button onClick={handleReset}>Reset</button>
```
