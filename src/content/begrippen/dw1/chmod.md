---
type: begrip
slug: "chmod"
titel: "chmod"
beginletter: "C"
vak: "DW1"
semester: "SEM1"
gerelateerde_vakken: ["DevOps", "Web Services"]
tags: ["linux", "bash", "beveiliging", "permissies"]
---

# chmod

*Het commando `chmod` (change mode) wordt in Linux en Unix gebruikt om de toegangsrechten van bestanden en mappen aan te passen. Rechten worden toegekend aan de eigenaar (user), de groep (group) en overigen (others) voor lezen (r=4), schrijven (w=2) en uitvoeren (x=1).*

### Over de vakken heen
Tijdens deployment in **DevOps** of bij het configureren van een webserver (Nginx/Apache) moet je webbestanden en uploads vaak de juiste permissies geven (bijvoorbeeld `644` voor bestanden, `755` voor mappen) zodat de webserver ze kan serveren zonder veiligheidslekken te veroorzaken.

### Codevoorbeeld
```bash
# Maak een shellscript uitvoerbaar voor de eigenaar en groep
chmod 750 run-app.sh
```
