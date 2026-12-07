---
type: error
slug: "dw1-cli-path-space-syntax-error"
foutcode: "The syntax of the command is incorrect / No such file or directory"
titel: "Paden met spaties niet omsloten door aanhalingstekens"
vak: "DW1"
semester: "SEM1"
gerelateerde_begrippen: ["absoluut-pad", "relatief-pad"]
tags: ["windows", "cmd", "bash", "paden"]
---

# The syntax of the command is incorrect / No such file or directory

### Waarom gebeurt dit?
Zowel in Windows CMD als in Linux Bash fungeert een spatie standaard als scheidingsteken (delimiter) tussen argumenten. Als een bestands- of mapnaam een spatie bevat (zoals `C:\Program Files` of `Mijn Documenten`), interpreteert de shell de tekst na de spatie als een tweede losstaand argument.

### Hoe los je het meteen op?
Plaats paden en bestandsnamen met spaties altijd tussen dubbele aanhalingstekens (`"..."`).

```cmd
:: ❌ Fout: spatie splitst het commando in twee argumenten
cd C:\Program Files\Git
type C:\Mijn Documenten\info.txt

:: ✅ Goed: omsluit het pad met dubbele aanhalingstekens
cd "C:\Program Files\Git"
type "C:\Mijn Documenten\info.txt"
```
