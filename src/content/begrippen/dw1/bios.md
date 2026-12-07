---
type: begrip
slug: "bios"
titel: "BIOS"
beginletter: "B"
vak: "DW1"
semester: "SEM1"
gerelateerde_vakken: ["Besturingssystemen", "Computerarchitectuur"]
tags: ["hardware", "firmware", "booten"]
---

# BIOS

*Het BIOS (Basic Input/Output System) is de traditionele firmware die permanent op een ROM-chip op het moederbord is opgeslagen. Het test bij het inschakelen van de computer de essentiële hardware (POST) en start vervolgens de bootloader van het besturingssysteem op.*

### Over de vakken heen
Als softwareontwikkelaar kom je rechtstreeks in het BIOS (of de moderne opvolger UEFI) om instellingen zoals **hardware-virtualisatie (Intel VT-x / AMD-V)** te activeren, wat noodzakelijk is om virtualisatietools zoals Docker, VirtualBox of WSL te kunnen draaien.

### Codevoorbeeld
```plaintext
Koude start ──> BIOS ROM laadt in RAM ──> Hardwarecheck (POST) ──> Boot Device Selectie
```
