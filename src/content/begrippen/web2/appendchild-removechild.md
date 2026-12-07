---
type: begrip
slug: "appendchild-removechild"
titel: "appendChild en removeChild"
beginletter: "A"
vak: "WEB2"
semester: "SEM2"
gerelateerde_vakken: ["Web 1", "Web 3", "Data Structures"]
tags: ["dom", "nodes", "manipulatie", "tree"]
---

# appendChild en removeChild

*Methoden van een DOM-node waarmee je een kind-node expliciet toevoegt als laatste element of verwijdert uit een ouder-element. Hiermee manipuleer je de DOM-boom rechtstreeks met echte node-objecten zonder bestaande elementen opnieuw te parsen.*

### Over de vakken heen
In C# UI-frameworks (zoals WPF) komt dit overeen met `panel.Children.Add(element)` en `panel.Children.Remove(element)`. Binnen algemene boomdatastructuren (Data Structures & Algoritmen) representeren dit de fundamentele bewerkingen `insertChild` en `deleteChild` op een n-aire boomnode.

### Codevoorbeeld
```javascript
const lijst = document.querySelector("#ingrediënten");
const nieuwItem = document.createElement("li");
nieuwItem.textContent = "Boter";

// Toevoegen aan de DOM-tree
lijst.appendChild(nieuwItem);

// Verwijderen uit de DOM-tree
lijst.removeChild(nieuwItem);
```
