---
type: begrip
slug: "break"
titel: "Break"
beginletter: "B"
vak: "PRGB"
semester: "SEM1"
gerelateerde_vakken: ["PRGC#", "WBD"]
tags: ["controlestructuren", "lussen", "keywords"]
---

# Break

Het **break**-statement is een C#-sleutelwoord dat wordt gebruikt om de uitvoering van een herhalingsstructuur (`for`, `foreach`, `while`, `do while`) of een `switch`-blok onmiddellijk voortijdig te beëindigen. Zodra de compiler een `break` tegenkomt, springt de programmabesturing direct naar de eerste instructie buiten de omsluitende lus. Dit voorkomt onnodige iteraties en spaart processorkracht uit zodra een zoekresultaat of stopconditie is bereikt.

### Over de vakken heen
* **C#:** Wordt courant ingezet bij lineaire zoekalgoritmes in arrays of collecties om de lus te stoppen zodra het gezochte element gevonden is.
* **HTML/JS/TS:** Werkt identiek binnen `for`- en `while`-lussen in JavaScript en TypeScript.
* **SQL:** In procedurale SQL (zoals T-SQL of PL/SQL) bestaat `BREAK` eveneens om een `WHILE`-lus te verlaten.
* **Git:** Niet van toepassing in versiebeheer, behalve als syntax in geschreven broncodecommits.

### Codevoorbeeld
```csharp
string[] studenten = { "Jan", "Miet", "Joris", "Cornelia" };
string gezocht = "Miet";

foreach (string student in studenten)
{
    if (student == gezocht)
    {
        Console.WriteLine($"{gezocht} is aanwezig!");
        break; // Stop verdere controles van de resterende studenten
    }
}
```
