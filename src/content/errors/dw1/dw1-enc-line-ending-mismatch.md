---
type: error
slug: "dw1-enc-line-ending-mismatch"
foutcode: "CRLF / LF mismatch (Syntax error / unexpected newline in Linux)"
titel: "Foutieve regeleindes bij scriptoverdracht tussen Windows en Linux"
vak: "DW1"
semester: "SEM1"
gerelateerde_begrippen: ["unicode-utf8", "format-hex", "bash"]
tags: ["encodings", "talstelsels", "crlf", "lf", "powershell"]
---

# CRLF / LF mismatch (Syntax error / unexpected newline in Linux)

### Waarom gebeurt dit?
Windows markeert het einde van een tekstregel met twee karakters: Carriage Return + Line Feed (`CRLF`, bytes `0x0D 0x0A` oftewel `\r\n`). Linux verwacht uitsluitend Line Feed (`LF`, byte `0x0A` oftewel `\n`). Wanneer een script op Windows wordt bewerkt en vervolgens in WSL/Linux wordt gestart, leest de Linux-shell het verborgen `\r`-teken als een ongeldig commando-onderdeel (bijv. `/bin/bash^M: bad interpreter`).

### Hoe los je het meteen op?
Inspecteer het bestand met `Format-Hex` in PowerShell om te controleren of er `0D 0A` voorkomt. Sla scripts in de teksteditor (VS Code/Notepad++) expliciet op met **LF**-regeleindes in plaats van **CRLF**, of converteer het in Linux via `dos2unix`.

```powershell
# ❌ Opsporen van het probleem via PowerShell
Get-Content -Path .\script.sh -Raw | Format-Hex
# Als je de byte-sequentie "0D 0A" ziet, bevat het Windows CRLF-eindes.

# ✅ Oplossing in VS Code of Linux terminal:
# Converteer regeleindes naar zuivere Unix LF (\n)
dos2unix script.sh
```
