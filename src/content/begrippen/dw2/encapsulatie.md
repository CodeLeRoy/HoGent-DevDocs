---
type: begrip
slug: "encapsulatie"
titel: "Encapsulatie (Netwerken)"
beginletter: "E"
vak: "DW2"
semester: "SEM2"
gerelateerde_vakken: ["Netwerken", "Software Engineering"]
tags: ["netwerken", "tcp-ip", "osi", "protocollen"]
---

# Encapsulatie (Netwerken)

*Het proces waarbij gegevens van een hogere netwerklaag stap voor stap worden ingepakt in een nieuw gegevenspakket met specifieke header-informatie op de lagere lagen. Applicatiedata wordt verpakt in een TCP-segment (transport), vervolgens in een IP-pakket (netwerk) en tenslotte in een Ethernet-frame (datalink) voor fysieke verzending. Bij de ontvanger vindt decapsulatie plaats in omgekeerde volgorde.*

### Over de vakken heen
Niet te verwarren met *encapsulation* (inkapseling) in Object-Oriented Programming (C#), waar data en methoden worden afgeschermd met private access modifiers; in netwerken betreft het letterlijk het toevoegen van headers per protocollaag.

### Codevoorbeeld
```text
[ Applicatiedata (bijv. HTTP GET) ]
       ↓ Encapsulatie (Transportlaag: voegt TCP-poorten toe)
[ TCP Header | Applicatiedata ]  (= TCP Segment)
       ↓ Encapsulatie (Internetlaag: voegt IP-adressen toe)
[ IP Header | TCP Header | Applicatiedata ]  (= IP Packet)
       ↓ Encapsulatie (Datalinklaag: voegt MAC-adressen toe)
[ Ethernet Header | IP Header | TCP Header | Applicatiedata | Trailer ] (= Frame)
```
