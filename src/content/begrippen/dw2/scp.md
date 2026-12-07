---
type: begrip
slug: "scp"
titel: "SCP (Secure Copy Protocol)"
beginletter: "S"
vak: "DW2"
semester: "SEM2"
gerelateerde_vakken: ["CLOUD"]
tags: ["ssh", "linux", "bestandsoverdracht", "security"]
---

# SCP (Secure Copy Protocol)

*Een netwerkprotocol en CLI-commando waarmee bestanden en mappen veilig en geëncrypteerd gekopieerd worden tussen een lokale machine en een externe server. SCP maakt gebruik van het onderliggende SSH-protocol (standaard poort 22) voor authenticatie en databeveiliging. Het ondersteunt zowel het uploaden naar als downloaden van externe Linux-omgevingen.*

### Over de vakken heen
Veelgebruikt om gecompileerde webbestanden (HTML, CSS, JS) of .NET publish artifacts snel handmatig naar een test- of cloudserver op Azure over te dragen.

### Codevoorbeeld
```bash
# Kopieer een lokale website-map recursief naar een externe webserver
scp -r ./html student@dw2demo.northeurope.cloudapp.azure.com:/var/www/html/
```
