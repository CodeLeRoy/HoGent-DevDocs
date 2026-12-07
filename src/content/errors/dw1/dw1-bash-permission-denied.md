---
type: error
slug: "dw1-bash-permission-denied"
foutcode: "bash: ./script.sh: Permission denied"
titel: "Toegang geweigerd bij uitvoeren van Bash-script"
vak: "DW1"
semester: "SEM1"
gerelateerde_begrippen: ["chmod", "bash", "permissies"]
tags: ["linux", "bash", "chmod", "rechten"]
---

# bash: ./script.sh: Permission denied

### Waarom gebeurt dit?
In Linux heeft een nieuw aangemaakt bestand standaard alleen lees- en schrijfrechten (bijvoorbeeld `644` oftewel `-rw-r--r--`). Het *execute*-bit (`x`) ontbreekt, waardoor de shell weigert het script rechtstreeks als programma op te starten.

### Hoe los je het meteen op?
Voeg uitvoerrechten toe aan het script met het commando `chmod +x` of via octale permissies (`chmod 755`), en voer het script daarna opnieuw uit met `./`.

```bash
# ❌ Fout: direct uitvoeren zonder execute-permissie
touch script.sh
./script.sh
# Resultaat: bash: ./script.sh: Permission denied

# ✅ Goed: eerst uitvoerrechten toekennen
chmod +x script.sh
./script.sh
```
