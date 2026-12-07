---
type: begrip
slug: "nat"
titel: "NAT (Network Address Translation)"
beginletter: "N"
vak: "DW2"
semester: "SEM2"
gerelateerde_vakken: ["Netwerken", "Cloud"]
tags: ["netwerken", "routing", "ipv4", "firewall"]
---

# NAT (Network Address Translation)

*Een netwerktechnologie op routers die meerdere private IP-adressen binnen een LAN vertaalt naar één enkel openbaar IP-adres op het WAN. Hierdoor kunnen talloze apparaten gelijktijdig internetten met een beperkt aantal publieke IPv4-adressen. Een NAT-router fungeert tevens als basisbeveiliging door ongevraagd binnenkomend netwerkverkeer standaard te blokkeren.*

### Over de vakken heen
Zowel in VirtualBox (NAT-netwerkmodus) als in Azure cloud-architecturen schermt NAT virtuele servers af van directe internetblootstelling.

### Codevoorbeeld
```text
[ Private Host: 192.168.1.10:50123 ]
              ↓
[ NAT-Router: Publiek IP 84.198.20.5:41000 ] ↔ [ Webserver Internet ]
```
