---
type: error
slug: "dw1-fs-fat32-filesize-exceeded"
foutcode: "The file is too large for the destination file system"
titel: "Bestand groter dan 4 GiB op een FAT32-bestandssysteem"
vak: "DW1"
semester: "SEM1"
gerelateerde_begrippen: ["fat32", "ntfs", "ext4"]
tags: ["bestandssystemen", "opslag", "fat32", "partities"]
---

# The file is too large for the destination file system

### Waarom gebeurt dit?
De leerstoflijst en slides benadrukken de **belangrijkste beperking van FAT32**: een individueel bestand mag nooit groter zijn dan **4 GiB** (min 1 byte). Zelfs als een USB-stick of partitie van 64 GB nog 50 GB vrije ruimte heeft, faalt het kopiëren van een ISO-bestand of VM-image van 4,5 GB onherroepelijk.

### Hoe los je het meteen op?
Formatteer het opslagmedium naar een moderner bestandssysteem dat grote bestanden ondersteunt, zoals **NTFS** (voor Windows), **exFAT** (voor universele uitwisseling tussen Windows en Mac) of **ext4** (voor Linux).

```cmd
:: ❌ Fout: kopiëren van een Windows 11 ISO (5+ GB) naar een FAT32 USB-station
copy Win11.iso E:\
:: Resultaat: Bestand is te groot voor het doelbestandssysteem.

:: ✅ Goed: USB-station formatteren naar NTFS of exFAT
format E: /FS:NTFS /Q
copy Win11.iso E:\
```
