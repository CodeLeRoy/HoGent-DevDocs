---
type: begrip
slug: "hypervisor"
titel: "Hypervisor"
beginletter: "H"
vak: "DW2"
semester: "SEM2"
gerelateerde_vakken: ["Besturingssystemen", "Cloud"]
tags: ["virtualisatie", "virtualbox", "infrastructuur"]
---

# Hypervisor

*Een softwarelaag of hardwareplatform dat virtuele machines creëert, beheert en uitvoert door fysieke hardwarebronnen te virtualiseren. Bij een Type-2 hypervisor (zoals VirtualBox) draait de virtualisatiesoftware bovenop een bestaand host-besturingssysteem. De hypervisor wijst virtuele CPU's, werkgeheugen en virtuele harde schijven (.vdi) toe aan guest-VM's.*

### Over de vakken heen
Vormt het fundament onder cloudcomputing (zoals Microsoft Azure) en lokale ontwikkeltools; bij Docker Desktop is hypervisorsupport (zoals WSL2/Hyper-V) noodzakelijk om een Linux-kernel op Windows te draaien.

### Codevoorbeeld
```text
:: Hypervisor launch type activeren in Windows voor virtualisatie
bcdedit /set hypervisorlaunchtype auto
```
