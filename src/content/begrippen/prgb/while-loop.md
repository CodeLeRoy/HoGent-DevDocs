---
type: begrip
slug: "while-loop"
titel: "While-loop"
beginletter: "W"
vak: "PRGB"
semester: "SEM1"
gerelateerde_vakken: ["PRGC#", "WBD"]
tags: ["controlestructuren", "iteratie", "lussen"]
---

# While-loop

Een **while-loop** is een herhalingsstructuur die een codeblok herhaaldelijk uitvoert zolang een vooraf geteste boolean voorwaarde waar (`true`) blijft. In tegenstelling tot een `do while`-lus controleert de while-loop de conditie aan de start van de iteratie, waardoor het codeblok mogelijk nul keer wordt uitgevoerd als de voorwaarde initieel al `false` is. Het is de aangewezen structuur wanneer het aantal iteraties afhankelijk is van dynamische runtime-factoren.

### Over de vakken heen
* **C#:** Cruciaal bij het sequentieel inlezen van streams (zoals `while (!sr.EndOfStream)`) of bij iteratieve algoritmes met een onbekende afloop.
* **HTML/JS/TS:** Functioneert identiek in JavaScript en TypeScript.
* **SQL:** T-SQL ondersteunt de `WHILE`-lus voor batchscripts en database-onderhoud.
* **Git:** Bash-lussen in Git-scripts gebruiken vaak `while read line; do ... done` om commitlogs regel voor regel door te nemen.

### Codevoorbeeld
```csharp
int resterendePogingen = 3;

while (resterendePogingen > 0)
{
    Console.WriteLine($"U heeft nog {resterendePogingen} pogingen over.");
    resterendePogingen--;
}
Console.WriteLine("Pogingen opgebruikt.");
```
