---
type: begrip
slug: "secure-boot"
titel: "Secure Boot"
beginletter: "S"
vak: "DW1"
semester: "SEM1"
gerelateerde_vakken: ["Beveiliging", "Besturingssystemen"]
tags: ["uefi", "beveiliging", "booten"]
---

# Secure Boot

*Secure Boot is een beveiligingsstandaard binnen UEFI die controleert of opstartbestanden en drivers digitaal ondertekend zijn door een vertrouwde fabrikant. Het verhindert dat kwaadaardige software (zoals rootkits of bootkits) nog vóór het laden van het besturingssysteem actief kan worden.*

### Over de vakken heen
Secure Boot is een strikte systeemvereiste voor de installatie van **Windows 11**. Als developer loop je er soms tegenaan bij het configureren van dual-boot Linux-omgevingen of custom virtualisatie-drivers die door Secure Boot geblokkeerd worden tenzij ze handmatig worden vertrouwd.

### Codevoorbeeld
```plaintext
UEFI Start ──> Controle digitale handtekening Bootloader:
               ├── Handtekening GELDIG   ──> Laad Windows/Linux Kernel
               └── Handtekening ONGELDIG ──> Blokkeer Boot & Toon Beveiligingswaarschuwing
```
