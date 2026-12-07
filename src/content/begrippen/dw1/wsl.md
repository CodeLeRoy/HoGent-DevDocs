---
type: begrip
slug: "wsl"
titel: "WSL (Windows Subsystem for Linux)"
beginletter: "W"
vak: "DW1"
semester: "SEM1"
gerelateerde_vakken: ["DevOps", "Web Services", "Project Werk"]
tags: ["windows", "linux", "virtualisatie", "bash"]
---

# WSL (Windows Subsystem for Linux)

*WSL is een integratielaag in Windows waarmee ontwikkelaars een volwaardige Linux-omgeving (zoals Ubuntu) direct binnen Windows kunnen draaien zonder de overhead van een traditionele virtuele machine. Het maakt naadloze bestandsuitwisseling tussen het Windows-bestandssysteem en de Linux-shell mogelijk via koppelingen zoals `/mnt/c/`.*

### Over de vakken heen
WSL vormt de kern van moderne ontwikkelstacks op Windows: het laat toe om Docker-containers native op de Linux-kernel te draaien, en met de extensie **WSL Remote** in Visual Studio Code ontwikkel en debug je rechtstreeks binnen de Linux-omgeving.

### Codevoorbeeld
```cmd
:: Installeer Ubuntu onder WSL vanuit Windows Command Prompt
wsl --install -d Ubuntu
```
