---
type: begrip
slug: "default-gateway"
titel: "Default Gateway"
beginletter: "D"
vak: "DW2"
semester: "SEM2"
gerelateerde_vakken: ["Netwerken", "Cloud Infrastructure"]
tags: ["netwerken", "routing", "ip", "verkeer"]
---

# Default Gateway

*Het IP-adres van de router die een lokaal subnet verbindt met externe netwerken en het openbare internet. Wanneer een computer een pakket wil versturen naar een bestemming buiten zijn eigen subnetmasker, stuurt hij dit pakket verplicht door naar deze gateway. Zonder geconfigureerde gateway kan een computer enkel communiceren met toestellen binnen hetzelfde lokale netwerk.*

### Over de vakken heen
Cruciaal bij het configureren van backend servers, VM's op Azure of Docker network bridges die API-aanroepen moeten doen naar externe webservices.

### Codevoorbeeld
```bash
# De actieve default gateway controleren op Linux
ip route
# Typische output: default via 10.0.2.2 dev enp0s3 proto dhcp
```
