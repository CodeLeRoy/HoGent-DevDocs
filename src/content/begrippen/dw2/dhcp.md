---
type: begrip
slug: "dhcp"
titel: "DHCP (Dynamic Host Configuration Protocol)"
beginletter: "D"
vak: "DW2"
semester: "SEM2"
gerelateerde_vakken: ["Netwerken", "Systeembeheer"]
tags: ["netwerken", "ip-configuratie", "automatisatie"]
---

# DHCP (Dynamic Host Configuration Protocol)

*Een netwerkprotocol dat automatisch netwerkparameters toekent aan aangesloten apparaten. Een DHCP-server levert onder meer een dynamisch IP-adres, subnetmasker, default gateway en DNS-servers via een tijdelijke huurovereenkomst (lease). Hierdoor is handmatige statische IP-configuratie op individuele werkstations overbodig.*

### Over de vakken heen
Zowel thuisrouters als virtuele netwerken in Microsoft Azure of VirtualBox draaien DHCP-services zodat je ontwikkel-VM direct operationeel is met netwerktoegang.

### Codevoorbeeld
```bash
# Bekijk actieve DHCP-leasegegevens op Ubuntu via netplan
sudo netplan ip leases enp0s3
```
