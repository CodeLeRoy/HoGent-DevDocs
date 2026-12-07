---
type: begrip
slug: "poort-transportlaag"
titel: "Poort (Transportlaag)"
beginletter: "P"
vak: "DW2"
semester: "SEM2"
gerelateerde_vakken: ["Netwerken", "Backend Development"]
tags: ["netwerken", "tcp", "udp", "poorten"]
---

# Poort (Transportlaag)

*Een 16-bits numerieke identificatiecode (tussen 0 en 65535) op de transportlaag die netwerkverkeer naar het juiste actieve proces of applicatie op een computer routeert. Bekende systeempoorten (0-1023) omvatten poort 22 voor SSH, 80 voor HTTP en 443 voor HTTPS. Een netwerkverbinding wordt altijd uniek bepaald door de combinatie van source IP, source poort, destination IP en destination poort.*

### Over de vakken heen
Bij het bouwen van REST API's in ASP.NET Core of Express.js specificeer je op welke poort de lokale webserver luistert (bijv. poort 5000 of 8080).

### Codevoorbeeld
```bash
# Controleren welke poorten momenteel in 'LISTEN'-status staan
sudo netstat -ntulp
```
