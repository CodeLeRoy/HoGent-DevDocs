---
type: begrip
slug: "for-loop"
titel: "For-loop"
beginletter: "F"
vak: "PRGB"
semester: "SEM1"
gerelateerde_vakken: ["PRGC#", "WBD"]
tags: ["controlestructuren", "iteratie", "lussen"]
---

# For-loop

De **for-loop** is een herhalingsstructuur die bij uitstek wordt ingezet wanneer het aantal benodigde iteraties op voorhand bekend of voorspelbaar is. De hoofding van een for-loop bundelt drie cruciale elementen: de initialisatie van de tellervariabele, de herhalingsvoorwaarde en de stapaanpassing per iteratie. De lus blijft herhalen zolang de voorwaarde naar `true` evalueert.

### Over de vakken heen
* **C#:** De standaard lus voor array-indexering en begrensde herhalingen: `for (int i = 0; i < limiet; i++)`.
* **HTML/JS/TS:** Heeft exact dezelfde syntax en logica in JavaScript en TypeScript.
* **SQL:** SQL is declaratieve set-gebaseerde logica; lussen worden daar vermeden ten gunste van `SELECT`-queries over rijen, tenzij men met cursors of iteratieve scripts werkt.
* **Git:** Bash-scripts binnen Git-hooks maken vaak gebruik van `for file in $(git diff --cached --name-only)` structuren.

### Codevoorbeeld
```csharp
// Druk de tafel van 7 af
int tafel = 7;
for (int i = 1; i <= 10; i++)
{
    int product = i * tafel;
    Console.WriteLine($"{i} x {tafel} = {product}");
}
```
