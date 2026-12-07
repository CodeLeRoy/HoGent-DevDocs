---
type: begrip
slug: "firewall"
titel: "Firewall"
beginletter: "F"
vak: "DW2"
semester: "SEM2"
gerelateerde_vakken: ["Netwerken", "Security & Cloud"]
tags: ["beveiliging", "netwerken", "filtering", "poorten"]
---

# Firewall

*Een beveiligingssysteem dat inkomend en uitgaand netwerkverkeer inspecteert en filtert aan de hand van vastgelegde beveiligingsregels. Firewalls blokkeren of accepteren pakketten primair op basis van bron- en doel-IP-adressen en transportpoortnummers. Ze kunnen lokaal draaien op een besturingssysteem of als netwerkapparaat aan de rand van een LAN of cloud-omgeving.*

### Over de vakken heen
Bij het hosten van applicaties op Azure (Network Security Groups - NSG) moet je firewallregels definiëren om poorten zoals 80 (HTTP), 443 (HTTPS) of 22 (SSH) open te zetten voor het publiek.

### Codevoorbeeld
```bash
# Azure CLI: open poort 80 op de Network Security Group (firewall)
az vm open-port --resource-group dw2-rg --name dw2-vm --port 80
```
