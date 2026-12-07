---
type: begrip
slug: "batch-script"
titel: "Batch script"
beginletter: "B"
vak: "DW1"
semester: "SEM1"
gerelateerde_vakken: ["DevOps", "Programmeren Basis"]
tags: ["windows", "cmd", "scripting", "automatisering"]
---

# Batch script

*Een batch-script is een tekstbestand met de extensie `.bat` waarin opeenvolgende Windows-commando's worden gebundeld. Door het script uit te voeren worden alle opdrachten automatisch en na elkaar afgehandeld zonder handmatige tussenkomst.*

### Over de vakken heen
Tijdens software-ontwikkeling in **C# / .NET** worden `.bat`- of `.cmd`-scripts regelmatig gebruikt om lokale ontwikkelomgevingen klaar te zetten, databases te initialiseren of buildprocessen aan te trappen voorafgaand aan tests.

### Codevoorbeeld
```cmd
@echo off
rem Script om tijdelijke map te legen en opnieuw te maken
rmdir /s /q testje 2>nul
mkdir testje
echo Demo klaar!
pause
```
