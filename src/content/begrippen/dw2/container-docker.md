---
type: begrip
slug: "container-docker"
titel: "Container (Docker)"
beginletter: "C"
vak: "DW2"
semester: "SEM2"
gerelateerde_vakken: ["DevOps", "Fullstack Development"]
tags: ["docker", "virtualisatie", "containers", "deployment"]
---

# Container (Docker)

*Een lichtgewicht, geïsoleerde uitvoeringsomgeving die een applicatie samen met al haar afhankelijkheden verpakt draait. In tegenstelling tot een klassieke VM deelt een container de kernel van het host-besturingssysteem, waardoor deze binnen fracties van seconden opstart en minimaal geheugen verbruikt. Een container is de actieve, draaiende instantie van een statische Docker image.*

### Over de vakken heen
In moderne microservice-architecturen in C# (.NET Web API) of Node.js containeriseer je de backend, frontend en databank om identieke ontwikkel- en productieomgevingen te garanderen.

### Codevoorbeeld
```bash
# Start een Nginx-container op de achtergrond met poort-mapping
docker run -d -p 8888:80 --name web-container nginx:alpine
docker ps
```
