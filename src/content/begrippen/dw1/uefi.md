---
type: begrip
slug: "uefi"
titel: "UEFI"
beginletter: "U"
vak: "DW1"
semester: "SEM1"
gerelateerde_vakken: ["Hardware", "Besturingssystemen"]
tags: ["firmware", "uefi", "booten", "beveiliging"]
---

# UEFI

*UEFI (Unified Extensible Firmware Interface) is de moderne, grafische opvolger van het verouderde BIOS. Het biedt snellere opstarttijden, ondersteunt muisbesturing, integreert met moderne GPT-schijven van meer dan 2 TiB en implementeert geavanceerde beveiliging zoals Secure Boot.*

### Over de vakken heen
Bij het opzetten van virtuele machines (VM's) in tools zoals Hyper-V of VirtualBox moet je als ontwikkelaar kiezen tussen Generation 1 (verouderd BIOS) of Generation 2 (UEFI). Recente gastbesturingssystemen vereisen UEFI Generation 2 voor TPM-ondersteuning en veilige bootprocessen.

### Codevoorbeeld
```plaintext
Klassiek: BIOS ──> MBR Partition Table ──> Legacy Boot
Modern:   UEFI ──> GPT Partition Table ──> EFI Systeempartitie (ESP) ──> Secure Boot
```
