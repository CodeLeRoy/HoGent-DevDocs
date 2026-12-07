---
type: begrip
slug: "gpt"
titel: "GPT (GUID Partition Table)"
beginletter: "G"
vak: "DW1"
semester: "SEM1"
gerelateerde_vakken: ["Hardware", "Besturingssystemen"]
tags: ["opslag", "partitietabel", "uefi"]
---

# GPT (GUID Partition Table)

*GPT is de moderne standaard voor partitietabellen op schijven en de directe opvolger van MBR. Het ondersteunt schijfgroottes ver boven de 2 TiB, staat standaard tot 128 primaire partities toe en bewaart een redundante reservekopie van de partitie-informatie aan het einde van de schijf.*

### Over de vakken heen
Elke moderne ontwikkel-pc die gebruikmaakt van UEFI en Windows 11 of recente Linux-versies draait verplicht op een GPT-gepartitioneerde SSD om te kunnen profiteren van Secure Boot en NVMe-snelheden.

### Codevoorbeeld
```plaintext
Schijfbegin: [Protective MBR] ──> [Primaire GPT Header] ──> [Partities...] ──> [Secundaire GPT Backup (Schijfeinde)]
```
