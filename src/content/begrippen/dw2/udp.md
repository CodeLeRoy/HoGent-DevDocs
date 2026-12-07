---
type: begrip
slug: "udp"
titel: "UDP (User Datagram Protocol)"
beginletter: "U"
vak: "DW2"
semester: "SEM2"
gerelateerde_vakken: ["Netwerken", "Multimedia"]
tags: ["netwerken", "transportlaag", "streaming", "dns"]
---

# UDP (User Datagram Protocol)

*Een eenvoudig, connectieloos transportprotocol met minimale overhead dat prioriteit geeft aan snelheid boven betrouwbaarheid. UDP controleert niet of pakketten (datagrammen) aankomen, herstelt geen volgorde en verstuurt geen hertransmissies. Hierdoor is het uitermate geschikt voor real-time toepassingen zoals audiostreaming, online gaming en korte DNS-lookups.*

### Over de vakken heen
In game development (bijv. multiplayer in Unity/C#) of spraakverbindingen (VoIP) wordt UDP gekozen omdat lichte framedrops minder storend zijn dan de vertraging die TCP-hertransmissies veroorzaken.

### Codevoorbeeld
```bash
# DNS query uitvoeren (gebruikt standaard UDP poort 53)
nslookup -type=A hogent.be
```
