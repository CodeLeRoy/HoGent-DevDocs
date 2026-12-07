---
type: begrip
slug: "format-hex"
titel: "Format-Hex"
beginletter: "F"
vak: "DW1"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis", "Beveiliging"]
tags: ["powershell", "hexadecimaal", "encodings", "analyse"]
---

# Format-Hex

*`Format-Hex` is een PowerShell-cmdlet waarmee de ruwe binaire inhoud van bestanden byte voor byte wordt weergegeven in hexadecimaal formaat, naast de corresponderende ASCII-tekens. Het is een onmisbaar inspectie-instrument om verborgen bytes, regeleindes (CRLF vs. LF) en tekencodefouten op te sporen.*

### Over de vakken heen
In **Web Development** en **API development** ontstaat soms de beruchte 'Byte Order Mark (BOM)' fout bij JSON-bestanden. Met `Format-Hex` spoor je direct de verborgen hexadecimale bytes `EF BB BF` aan het begin van een UTF-8 bestand op.

### Codevoorbeeld
```powershell
# Maak een hexdump van een configuratiebestand
Get-Content -Path .\config.json -Raw | Format-Hex
```
