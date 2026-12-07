---
type: begrip
slug: "container"
titel: "Container (Docker)"
beginletter: "C"
vak: "CLOUD"
semester: "SEM3"
gerelateerde_vakken: ["Systeembeheer", "DevOps"]
tags: ["docker", "virtualisatie", "isolatie"]
---

# Container (Docker)

*Een gestandaardiseerde, lichtgewicht uitvoeringsomgeving die een applicatie samen met al haar afhankelijkheden, libraries en runtime isoleert van het onderliggende besturingssysteem. Dit garandeert dat software identiek functioneert op ontwikkel-, test- en cloudservers.*

### Over de vakken heen
Waar een virtuele machine een volledig besturingssysteem emuleert, delen containers de host-kernel. Dit lost het klassieke probleem *"bij mij op de machine werkte het wel"* op tussen teamleden en CI/CD-runners.

### Codevoorbeeld
```bash
# Starten van een container op basis van een gebouwde image
docker run -d -p 8080:8080 --name shipit-quote-service shipit-quote:v1
```
