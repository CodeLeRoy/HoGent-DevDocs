---
type: error
slug: "web2-array-sort-alphabetical-bias"
foutcode: "Onjuiste arrayvolgorde bij sort() zonder comparator"
titel: "Numerieke arrays sorteren zonder vergelijkingsfunctie"
vak: "WEB2"
semester: "SEM2"
gerelateerde_begrippen: ["sort-methode", "localecompare"]
tags: ["arrays", "sorteren", "examenvalkuil"]
---

# Onjuiste arrayvolgorde bij sort() zonder comparator

### Waarom gebeurt dit?
De standaard `.sort()`-methode van JavaScript converteert alle elementen eerst naar hun string-representatie en vergelijkt vervolgens hun lexicografische UTF-16 code-eenheden. Hierdoor wordt het getal `100` vóór het getal `25` geplaatst, omdat het karakter `"1"` alfabetisch voor `"2"` komt.

### Hoe los je het meteen op?
Geef bij het sorteren van getallen altijd een vergelijkingsfunctie mee die `a - b` retourneert (voor oplopend) of `b - a` (voor aflopend). Gebruik voor teksten altijd `a.localeCompare(b)`.

```javascript
let getallen = [100, 25, 5, 40];

// ❌ FOUT: Sorteert als tekst -> resultaat: [100, 25, 40, 5]
getallen.sort();

// ✅ GOED: Numerieke comparatorfunctie meegeven -> resultaat: [5, 25, 40, 100]
getallen.sort((a, b) => {
    return a - b;
});
```
