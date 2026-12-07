---
type: begrip
slug: "tcp"
titel: "TCP (Transmission Control Protocol)"
beginletter: "T"
vak: "DW2"
semester: "SEM2"
gerelateerde_vakken: ["Netwerken", "Webtechnologie"]
tags: ["netwerken", "transportlaag", "betrouwbaarheid", "protocollen"]
---

# TCP (Transmission Control Protocol)

*Een betrouwbaar, verbindingsgericht protocol op de transportlaag van het TCP/IP-model. TCP garandeert dat alle datapakketten zonder fouten, in de exacte volgorde en zonder verlies aankomen door middel van sessieopbouw (SYN/ACK 3-way handshake), volgnummers en ontvangstbevestigingen. Verloren geraakte segmenten worden automatisch opnieuw verzonden.*

### Over de vakken heen
Vormt het transportfundament onder applicatielaag-protocollen zoals HTTP, HTTPS, SSH en databaseverbindingen waarbij geen enkel bit verloren mag gaan.

### Codevoorbeeld
```text
Client                          Server
  | ------ SYN (Seq=0) ---------> |
  | <--- SYN-ACK (Seq=0, Ack=1) - |
  | ------ ACK (Ack=1) ---------> |
  [ Verbinding gereed voor data-overdracht ]
```
