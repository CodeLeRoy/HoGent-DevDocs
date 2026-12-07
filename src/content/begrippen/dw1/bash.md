---
type: begrip
slug: "bash"
titel: "Bash (Bourne-Again Shell)"
beginletter: "B"
vak: "DW1"
semester: "SEM1"
gerelateerde_vakken: ["DevOps", "Web Services", "Git", "DW2", "Scripting"]
tags: ["linux", "cli", "shell", "scripting", "automatisatie"]
---

# Bash (Bourne-Again Shell)

*Bash (Bourne-Again Shell) is de standaard interactieve command-line interface en scripttaal voor Unix-, Linux- en macOS-systemen. Het fungeert als tolk tussen de gebruiker en de Linux-kernel: Bash leest commando's in van het toetsenbord of uit een scriptbestand (`.sh`) en voert ze rechtstreeks uit op het besturingssysteem voor serverbeheer, batchverwerking en procesautomatisatie.*

### Over de vakken heen
* **Git (DW1 / DW2):** Op Windows werk je standaard met **Git Bash** om commando's identiek uit te voeren zoals op Linux-servers.
* **Linux Serverbeheer & Docker (DW2):** Vergelijkbaar met PowerShell en Windows CMD, maar met een sterke nadruk op POSIX-standaarden, pipes (`|`), redirections en automatisatiescripts (zoals `build-en-start-op-poort-8888.sh` voor Docker containers of beheer op Ubuntu VM's in VirtualBox en Azure).
* **DevOps & Web Services (SEM2 / SEM3):** Build-pipelines en Docker-containers worden vrijwel uitsluitend bestuurd met Bash-scripts.

### Codevoorbeeld
```bash
#!/bin/bash
# Eenvoudig Bash-script met shebang (DW1)
echo "Build gestart op: $(date)"
mkdir -p ./output

# Interactief Bash-script met rekenkundige expansie (DW2)
echo "Geef getal a:"
read a
echo "Geef getal b:"
read b
echo "De som is: $((a + b))"
```
