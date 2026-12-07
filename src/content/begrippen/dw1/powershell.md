---
type: begrip
slug: "powershell"
titel: "PowerShell"
beginletter: "P"
vak: "DW1"
semester: "SEM1"
gerelateerde_vakken: ["DevOps", "Programmeren Gevorderd"]
tags: ["windows", "cli", "scripting", "dotnet"]
---

# PowerShell

*PowerShell is de geavanceerde command-line shell en scriptomgeving van Microsoft, gebouwd bovenop het .NET framework. In tegenstelling tot traditionele shells die met platte tekststromen werken, wisselt PowerShell rijk getypeerde objecten uit tussen commando's (cmdlets).*

### Over de vakken heen
Omdat PowerShell direct integreert met **.NET (C#)**, kun je in PowerShell-scripts rechtstreeks C#-klassen, methodes en bibliotheken aanroepen om complexe taken of Azure-cloudimplementaties te automatiseren.

### Codevoorbeeld
```powershell
# Sorteer actieve processen op werkgeheugengebruik
Get-Process | Sort-Object -Property WorkingSet -Descending | Select-Object -First 5
```
