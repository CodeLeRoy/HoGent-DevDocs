---
type: begrip
slug: "port-forwarding"
titel: "Port Forwarding"
beginletter: "P"
vak: "DW2"
semester: "SEM2"
gerelateerde_vakken: ["Netwerken", "Security & Cloud"]
tags: ["netwerken", "nat", "virtualbox", "routing"]
---

# Port Forwarding

*Een configuratie op een NAT-router of hypervisor waarbij inkomend verkeer op een specifieke externe poort automatisch wordt doorgestuurd naar een intern IP-adres en poort. Dit stelt externe clients in staat om servers te bereiken die zich achter een private firewall of in een VM bevinden. In VirtualBox wordt dit toegepast om vanuit de host-browser een gast-webserver op poort 80 te bezoeken.*

### Over de vakken heen
Wordt ook in Docker gebruikt (`` `-p <host_poort>:<container_poort>` ``) om container-endpoints toegankelijk te maken voor ontwikkelaars.

### Codevoorbeeld
```bash
# VirtualBox Port Forwarding regel:
# Host IP: 127.0.0.1  | Host Poort: 8080
# Guest IP: 10.0.2.15 | Guest Poort: 80

# Bezoek vervolgens in de host-browser:
# http://localhost:8080/
```
