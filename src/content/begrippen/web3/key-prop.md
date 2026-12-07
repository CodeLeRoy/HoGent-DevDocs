---
type: begrip
slug: "key-prop"
titel: "Key Prop"
beginletter: "K"
vak: "WEB3"
semester: "SEM3"
gerelateerde_vakken: ["Algoritmen", "Web 2"]
tags: ["react", "rendering", "performance", "lijsten"]
---

# Key Prop

Een `key` is een speciale, unieke string- of getal-attribuut dat verplicht moet worden meegegeven aan elk root-element binnen een door React gerenderde lijst. React gebruikt deze sleutel tijdens het *reconciliation*-proces om te bepalen welke elementen in een verzameling zijn toegevoegd, gewijzigd of verwijderd. Er moet altijd gekozen worden voor een stabiele unieke identifier uit de data (zoals een databank-id) en nooit voor een willekeurige array-index.

### Over de vakken heen
In databanken (**SQL**) is de `key` identiek aan de noodzaak van een *Primary Key* om rijen uniek te identificeren. In mobiele of desktop frameworks (zoals C# WPF `ItemTemplate` of UI Virtualization) worden vergelijkbare sleutels gebruikt om lijstitems efficiënt te recyclen in het geheugen.

### Codevoorbeeld
```typescript
// FOUT: key={index} leidt tot bugs bij sorteren of filteren
// CORRECT: stabiele unieke id uit het domeinmodel
<ul>
  {movies.map((movie) => (
    <li key={movie.id}>
      {movie.title}
    </li>
  ))}
</ul>
```
