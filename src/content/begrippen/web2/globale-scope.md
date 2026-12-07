---
type: begrip
slug: "globale-scope"
titel: "Globale Scope"
beginletter: "G"
vak: "WEB2"
semester: "SEM2"
gerelateerde_vakken: ["C# Programmeren", "Clean Code", "Web 3"]
tags: ["scope", "variabelen", "architectuur"]
---

# Globale Scope

*Het bereik van variabelen die buiten functies worden gedeclareerd en daardoor toegankelijk zijn doorheen het volledige JavaScript-programma van de pagina. Overmatig gebruik van globale variabelen verhoogt het risico op naamsconflicten en datavervuiling aanzienlijk.*

### Over de vakken heen
In C# en Java wordt globale scope vermeden via klassen en `namespaces`. Publieke statische variabelen (`public static`) zijn in objectgeoriënteerd programmeren het equivalent van globale variabelen, wat binnen Clean Code als een anti-pattern wordt beschouwd als het onnodig wordt toegepast.

### Codevoorbeeld
```javascript
// Vermijd te veel losse globale variabelen; bundel ze indien nodig in 1 object
const globalState = {
    score: 0,
    gebruikers: []
};
```
