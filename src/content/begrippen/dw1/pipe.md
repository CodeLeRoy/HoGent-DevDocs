---
type: begrip
slug: "pipe"
titel: "Pipe (|)"
beginletter: "P"
vak: "DW1"
semester: "SEM1"
gerelateerde_vakken: ["DevOps", "Web Services", "DW2", "Scripting"]
tags: ["linux", "bash", "cli", "streams", "stdout", "stdin"]
---

# Pipe (|)

*Een pipe, aangeduid met het verticale streepje `|`, is een fundamenteel Unix/Linux-mechanisme dat de standaarduitvoer (STDOUT) van het voorafgaande commando direct doorsluist als invoer (STDIN) naar het volgende commando. Hierdoor kunnen kleine, gespecialiseerde CLI-tools (zoals `grep`, `wc`, `sort` en `cut`) eenvoudig worden gecombineerd tot krachtige verwerkingsketens.*

### Over de vakken heen
* **Linux CLI & Serverbeheer (DW1 / DW2):** Combineert commando's voor loganalyse en systeembeheer zonder tussenbestanden.
* **C# & JavaScript (PRG1 / WEB2 / WEB3):** Het Unix pipe-concept staat centraal in functioneel programmeren, method-chaining in C# LINQ (`data.Where(...).Select(...)`) en reactieve stromen (zoals `.pipe()` in RxJS of Node.js streams), waarbij de uitvoer van de ene transformatiefunctie de invoer vormt voor de volgende stap.

### Codevoorbeeld
```bash
# Lijst alle bestanden op en filter enkel op regels met 'error' (DW1)
ls -la | grep "error"

# Tel hoeveel lijnen in de syslog het woord 'error' bevatten (DW2)
cat /var/log/syslog | grep -i "error" | wc -l
```
