---
type: begrip
slug: "fat32"
titel: "FAT32"
beginletter: "F"
vak: "DW1"
semester: "SEM1"
gerelateerde_vakken: ["Hardware", "Besturingssystemen"]
tags: ["bestandssystemen", "opslag", "usb"]
---

# FAT32

*FAT32 (File Allocation Table 32) is een beproefd bestandssysteem dat compatibel is met vrijwel elk modern en legacy besturingssysteem, camera's en mediaspelers. De belangrijkste technische beperking is dat een individueel bestand maximaal 4 GiB groot mag zijn.*

### Over de vakken heen
Wanneer je installatiemedia maakt voor UEFI-systemen of data moet uitwisselen tussen Windows, Mac en Linux zonder extra drivers, is FAT32 of zijn opvolger exFAT de universele keuze.

### Codevoorbeeld
```cmd
:: Formatteer een USB-stick naar FAT32 via de Windows Command Prompt
format E: /FS:FAT32 /Q
```
