---
type: error
slug: "dw2-docker-port-already-allocated"
foutcode: "Bind for 0.0.0.0:8888 failed: port is already allocated"
titel: "Docker poortbinding faalt omdat hostpoort reeds bezet is"
vak: "DW2"
semester: "SEM2"
gerelateerde_begrippen: ["container-docker", "port-forwarding", "poort-transportlaag"]
tags: ["docker", "port-binding", "cli"]
---

# Bind for 0.0.0.0:8888 failed: port is already allocated

### Waarom gebeurt dit?
Tijdens de Docker-opdracht moet een Nginx-container gekoppeld worden aan poort 8888 op de host (`-p 8888:80`). Als je het startscript `build-en-start-op-poort-8888.sh` een tweede keer uitvoert zonder eerst de vorige container te stoppen en te verwijderen, probeert Docker dezelfde poort twee keer te claimen, wat resulteert in een bind-conflict.

### Hoe los je het meteen op?
Stop en verwijder de reeds draaiende container via `docker stop` en `docker rm`, of zorg dat je opruimscript `stop-en-remove-container.sh` correct wordt uitgevoerd voorafgaand aan een nieuwe run.

```bash
# ❌ FOUT: Direct opnieuw starten terwijl de container nog actief is
./build-en-start-op-poort-8888.sh

# ✅ GOED: Eerst de oude container stoppen en opruimen
docker stop my-web-container
docker rm my-web-container
# Of voer het voorziene script uit:
./stop-en-remove-container.sh
# Start daarna pas opnieuw:
./build-en-start-op-poort-8888.sh
```
