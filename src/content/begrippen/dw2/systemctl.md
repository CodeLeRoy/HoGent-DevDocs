---
type: begrip
slug: "systemctl"
titel: "Systemctl"
beginletter: "S"
vak: "DW2"
semester: "SEM2"
gerelateerde_vakken: ["Systeembeheer", "DevOps"]
tags: ["linux", "systemd", "daemons", "services"]
---

# Systemctl

*Het centrale beheercommando in moderne Linux-distributies om het `systemd`-init-systeem en achtergrondservices (daemons) aan te sturen. Met `systemctl` kan een beheerder de status van services inspecteren, ze starten, stoppen, herstarten en configureren om al dan niet automatisch op te starten tijdens de boot-procedure. Het vervangt oudere SysVinit-scripts.*

### Over de vakken heen
Wanneer je een backend in C# (.NET Core) als daemon deployed op Linux, maak je een systemd `.service`-bestand aan en beheer je de levenscyclus van je API met `systemctl`.

### Codevoorbeeld
```bash
# Service starten en instellen voor automatische start bij reboot
sudo systemctl start apache2
sudo systemctl enable apache2
sudo systemctl status apache2
```
