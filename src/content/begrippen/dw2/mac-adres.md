---
type: begrip
slug: "mac-adres"
titel: "MAC-adres (Media Access Control)"
beginletter: "M"
vak: "DW2"
semester: "SEM2"
gerelateerde_vakken: ["Netwerken", "Besturingssystemen"]
tags: ["netwerken", "ethernet", "datalink-laag", "hardware"]
---

# MAC-adres (Media Access Control)

*Het unieke fysieke hardware-adres van 48 bits (6 bytes) dat fabrieksmatig is toegekend aan een netwerkinterfacekaart (NIC). MAC-adressen worden gebruikt op de Datalinklaag (laag 2) om netwerkframes correct af te leveren binnen hetzelfde lokale subnet. Bij het passeren van een router worden de MAC-adressen in de Ethernet-header herschreven.*

### Over de vakken heen
Waar je applicatiecode op transport- en applicatieniveau werkt met poorten en IP-adressen, gebruikt de onderliggende netwerkinfrastructuur MAC-adressen om data fysiek bij de juiste netwerkpoort te krijgen.

### Codevoorbeeld
```bash
# MAC-adres opzoeken op Linux
ip link show
# Output: link/ether 08:00:27:74:8f:be brd ff:ff:ff:ff:ff:ff
```
