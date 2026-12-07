---
type: error
slug: "dw2-virtualbox-port-forwarding-missing"
foutcode: "ERR_CONNECTION_REFUSED op http://localhost:8080/"
titel: "Gast-webserver in VirtualBox onbereikbaar vanaf de host-browser"
vak: "DW2"
semester: "SEM2"
gerelateerde_begrippen: ["virtualbox", "port-forwarding", "nat", "poort-transportlaag"]
tags: ["virtualbox", "nat", "networking", "apache"]
---

# ERR_CONNECTION_REFUSED op `http://localhost:8080/`

### Waarom gebeurt dit?
De Ubuntu-gastserver draait achter een virtuele NAT-router van VirtualBox in een geïsoleerd subnet (bijv. `10.0.2.15/24`). De webbrowser op je fysieke Windows-host bevindt zich aan de buitenkant van dit NAT-netwerk en kan het interne IP-adres `10.0.2.15` niet rechtstreeks routeren. Zonder een geconfigureerde port-forwardingregel weigert de host de verbinding.

### Hoe los je het meteen op?
Stel in VirtualBox een port-forwardingregel in die poort 80 van de gast (`10.0.2.15`) doorstuurt naar een vrije hostpoort (bijv. `8080` op `127.0.0.1`).

```text
1. Ga in VirtualBox naar: VM Instellingen -> Netwerk -> Geavanceerd -> Poortdoorsturing
2. Voeg een nieuwe TCP-regel toe:
   ❌ FOUT: Gastpoort invullen op 22 of leeg laten bij het testen van webpagina's
   ✅ GOED:
   - Naam: Web
   - Protocol: TCP
   - Host-IP: 127.0.0.1
   - Hostpoort: 8080
   - Gast-IP: 10.0.2.15 (controleer met 'ip a' in Linux)
   - Gastpoort: 80

3. Surf nu in de Windows-browser naar:
   http://localhost:8080/
```
