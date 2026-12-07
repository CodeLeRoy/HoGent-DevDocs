---
type: begrip
slug: "apipa"
titel: "APIPA (Automatic Private IP Addressing)"
beginletter: "A"
vak: "DW2"
semester: "SEM2"
gerelateerde_vakken: ["Besturingssystemen", "Netwerken"]
tags: ["netwerken", "ipv4", "dhcp", "troubleshooting"]
---

# APIPA (Automatic Private IP Addressing)

*Een automatisch toegewezen IPv4-adres uit het bereik `169.254.0.0/16`. Een Windows-client kent zichzelf dit link-local adres toe wanneer er geen DHCP-server bereikbaar is op het netwerk. Het zien van een dergelijk adres wijst direct op een configuratie- of verbindingsprobleem met de router of DHCP-server.*

### Over de vakken heen
Bij het debuggen van software in gedistribueerde systemen of client-server applicaties wijst een 169.254.x.x-adres er meteen op dat je virtuele machine of ontwikkelomgeving geïsoleerd is en geen netwerkverbinding heeft.

### Codevoorbeeld
```text
:: Windows IP-configuratie controleren op APIPA-adressen
ipconfig /all
:: Als IPv4-adres begint met 169.254.x.x, is DHCP mislukt
```
