---
type: begrip
slug: "cidr-notatie"
titel: "CIDR-notatie (Classless Inter-Domain Routing)"
beginletter: "C"
vak: "DW2"
semester: "SEM2"
gerelateerde_vakken: ["Netwerken", "Cloud Infrastructure"]
tags: ["netwerken", "ipv4", "subnetting", "adressering"]
---

# CIDR-notatie (Classless Inter-Domain Routing)

*Een compacte notatie voor IP-adressen en subnetten waarbij het basisadres gevolgd wordt door een schuine streep en de lengte van het netwerkvoorvoegsel in bits (prefix-length). Zo staat `/24` voor een subnetmasker van 24 opeenvolgende enen (`255.255.255.0`), waardoor de resterende 8 bits overblijven voor hosts. Deze notatie is de universele standaard in netwerkdiagrammen en cloudconfiguraties.*

### Over de vakken heen
Bij het opzetten van Virtual Networks (VNet) in Microsoft Azure of AWS configureer je subnetten altijd via CIDR-blokken (bijv. `10.0.0.0/16`).

### Codevoorbeeld
```bash
# Subnet controleren op Linux via CIDR
ip a show enp0s3
# Output toont bijv.: inet 10.0.2.15/24
```
