---
type: begrip
slug: "dual-boot"
titel: "Dual Boot"
beginletter: "D"
vak: "DW1"
semester: "SEM1"
gerelateerde_vakken: ["Besturingssystemen", "DevOps"]
tags: ["booten", "partities", "besturingssystemen"]
---

# Dual Boot

*Dual Boot is een configuratie waarbij twee of meer besturingssystemen (bijvoorbeeld Windows en Ubuntu Linux) naast elkaar op verschillende partities van dezelfde computer geïnstalleerd staan. Bij het inschakelen van de machine toont een bootmanager (zoals GRUB) een keuzemenu waarin de gebruiker het gewenste besturingssysteem kiest.*

### Over de vakken heen
Voor developers biedt dual boot de mogelijkheid om native op Linux te ontwikkelen (bijvoorbeeld voor Docker- en kernel-level development) zonder de virtualisatie-overhead van VirtualBox, terwijl Windows beschikbaar blijft voor tools zoals Visual Studio en Office.

### Codevoorbeeld
```plaintext
[Hard Drive / SSD]
├── Partitie 1 (EFI Bootloader / GRUB Menu)
├── Partitie 2 (Windows 11 OS - NTFS)
└── Partitie 3 (Ubuntu Linux OS - ext4)
```
