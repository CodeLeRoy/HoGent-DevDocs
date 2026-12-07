---
type: begrip
slug: "mbr"
titel: "MBR (Master Boot Record)"
beginletter: "M"
vak: "DW1"
semester: "SEM1"
gerelateerde_vakken: ["Besturingssystemen", "Hardware"]
tags: ["opslag", "partitietabel", "bios"]
---

# MBR (Master Boot Record)

*Het MBR is de klassieke partitietabelstructuur die op de allereerste sector van een harde schijf of USB-stick staat. Het bevat de partitietabel en de initiële opstartcode voor het BIOS, maar kent restricties: een maximale schijfgrootte van 2 TiB en maximaal 4 primaire partities.*

### Over de vakken heen
Hoewel moderne systemen GPT gebruiken, is MBR-kennis cruciaal bij het formatteren van draagbare USB-sticks of micro-SD kaartjes voor embedded systemen (zoals Raspberry Pi), waar maximale hardwarecompatibiliteit met oudere apparatuur vereist is.

### Codevoorbeeld
```plaintext
Sector 0 van schijf: [Bootloader Code (446 bytes)] [Partitietabel (64 bytes)] [Signature (0x55AA)]
```
