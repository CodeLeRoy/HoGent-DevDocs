---
type: error
slug: "dw1-cmd-command-not-recognized"
foutcode: "'commando' is not recognized as an internal or external command"
titel: "Commando niet herkend in Windows CMD"
vak: "DW1"
semester: "SEM1"
gerelateerde_begrippen: ["omgevingsvariabele", "powershell", "bash"]
tags: ["windows", "cmd", "paden", "cli"]
---

# 'commando' is not recognized as an internal or external command

### Waarom gebeurt dit?
Dit gebeurt meestal door drie typische DW1-valkuilen:
1. **Linux-commando's typen in CMD:** Commando's zoals `ls`, `cat`, `pwd`, `clear` of `cp` bestaan niet standaard in Windows Command Prompt (daar heten ze `dir`, `type`, `cd`, `cls`, `copy`).
2. **Typfouten of optie-syntax:** In CMD gebruik je forward slashes voor opties (bijv. `dir /s`), terwijl men uit verwarring met Linux vaak `-s` typt.
3. **Het programma ontbreekt in de omgevingsvariabele `PATH`:** De map van het geïnstalleerde programma is niet toegevoegd aan Windows' zoekpaden.

### Hoe los je het meteen op?
Gebruik het equivalente Windows CMD-commando, of open een echte Linux-omgeving (zoals WSL of Git Bash) als je Unix-commando's wilt uitvoeren.

```cmd
:: ❌ Fout: Linux commando in Windows CMD
ls -la
cat config.txt

:: ✅ Goed: De juiste Windows CMD equivalenten
dir /s
type config.txt
```
