---
type: begrip
slug: "lan"
titel: "LAN (Local Area Network)"
beginletter: "L"
vak: "DW2"
semester: "SEM2"
gerelateerde_vakken: ["Netwerken"]
tags: ["netwerken", "infrastructuur", "hardware"]
---

# LAN (Local Area Network)

*Een lokaal en privaat computernetwerk dat apparaten binnen een beperkt geografisch gebied (zoals een woning, kantoor of schoolgebouw) onderling verbindt. Apparaten binnen hetzelfde LAN communiceren rechtstreeks met elkaar via switches op basis van MAC-adressen. Een LAN wordt via een router en modem gekoppeld aan het externe WAN.*

### Over de vakken heen
Lokale ontwikkelservers (zoals `localhost` of `127.0.0.1`) testen we eerst binnen ons eigen LAN alvorens applicaties naar een publieke cloud te publiceren.

### Codevoorbeeld
```bash
# Lokaal netwerkadres binnen LAN bekijken
ip a show enp0s3
# Geeft bijvoorbeeld een privaat IP-adres zoals 192.168.1.15
```
