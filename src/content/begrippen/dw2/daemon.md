---
type: begrip
slug: "daemon"
titel: "Daemon"
beginletter: "D"
vak: "DW2"
semester: "SEM2"
gerelateerde_vakken: ["Besturingssystemen", "Backend Development"]
tags: ["linux", "services", "systemd", "processen"]
---

# Daemon

*Een achtergrondproces op een Unix/Linux-systeem dat zonder directe tussenkomst van een interactieve gebruiker continue taken uitvoert of luistert naar binnenkomende verzoeken. De naam van een daemon eindigt traditioneel op de letter 'd', zoals `sshd`, `systemd` of `httpd`. Onder Windows en in moderne cloudcontexten wordt dit meestal aangeduid als een service of background worker.*

### Over de vakken heen
In C# bouw je achtergrondservices via `BackgroundService` of `IHostedService`; in relationele databases draait de database-engine (zoals de `mysqld`-daemon) continu op de achtergrond.

### Codevoorbeeld
```bash
# Status controleren van de SSH-daemon
sudo systemctl status ssh
# Herstarten van de Apache-webserverdaemon
sudo systemctl restart apache2
```
