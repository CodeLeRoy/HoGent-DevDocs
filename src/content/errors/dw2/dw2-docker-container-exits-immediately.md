---
type: error
slug: "dw2-docker-container-exits-immediately"
foutcode: "Container stopt onmiddellijk (Exited 0) na docker run"
titel: "Container stopt direct na opstarten door ontbrekend voorgrondproces"
vak: "DW2"
semester: "SEM2"
gerelateerde_begrippen: ["dockerfile", "container-docker", "daemon"]
tags: ["docker", "cmd", "daemon", "bash"]
---

# Container stopt onmiddellijk (Exited 0) na docker run

### Waarom gebeurt dit?
Een Docker-container blijft uitsluitend draaien zolang het hoofdproces (PID 1), gedefinieerd in het `CMD`-commando van de Dockerfile, actief blijft. Wanneer je een service op de achtergrond start (zoals `service apache2 start`) zonder een continu actief voorgrondproces, termineert het opstartcommando succesvol en sluit de container zichzelf direct af.

### Hoe los je het meteen op?
Laat de `CMD`-instructie in de Dockerfile eindigen met een blijvend proces zoals `bash` of start de server direct op de voorgrond (bijv. `nginx -g 'daemon off;'`).

```bash
# ❌ FOUT: Service start op de achtergrond; container sluit direct af
CMD service apache2 start

# ✅ GOED OPTIE 1 (Apache met actieve shell die blijft hangen):
CMD service apache2 start && bash

# ✅ GOED OPTIE 2 (Nginx direct op de voorgrond draaien):
CMD ["nginx", "-g", "daemon off;"]
```
