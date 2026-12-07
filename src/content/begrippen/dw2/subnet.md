---
type: begrip
slug: "subnet"
titel: "Subnet"
beginletter: "S"
vak: "DW2"
semester: "SEM2"
gerelateerde_vakken: ["Netwerken", "Cloud Infrastructure"]
tags: ["netwerken", "ipv4", "cidr", "segmentatie"]
---

# Subnet

*Een logisch afgebakend deelsegment van een groter IP-netwerk. Apparaten binnen hetzelfde subnet kunnen direct met elkaar communiceren via switches zonder tussenkomst van een router. Subnetten verbeteren de netwerkprestaties, beperken broadcast-verkeer en verhogen de beveiliging door verschillende afdelingen of servers te scheiden.*

### Over de vakken heen
Bij architectuurontwerp in Cloud Infrastructure worden servers verdeeld over publieke subnetten (bijv. webservers met internettoegang) en private subnetten (bijv. databases zonder externe toegang).

### Codevoorbeeld
```bash
# Subnet-inrichting voorbeeld:
# Netwerkadres: 192.168.1.0/24
# Subnetmasker: 255.255.255.0
# Eerste bruikbare host: 192.168.1.1
# Laatste bruikbare host: 192.168.1.254
# Broadcast-adres:       192.168.1.255
```
