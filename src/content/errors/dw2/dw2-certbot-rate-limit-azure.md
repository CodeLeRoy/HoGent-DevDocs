---
type: error
slug: "dw2-certbot-rate-limit-azure"
foutcode: "Error creating new order :: too many certificates already issued"
titel: "Certbot faalt door Let's Encrypt rate-limit op Azure-domein"
vak: "DW2"
semester: "SEM2"
gerelateerde_begrippen: ["fqdn", "dns", "lamp-stack"]
tags: ["certbot", "ssl", "azure", "apache", "security"]
---

# Error creating new order :: too many certificates already issued

### Waarom gebeurt dit?
Let's Encrypt hanteert een maximumlimiet op het aantal SSL-certificaten dat per week kan worden aangevraagd voor één hoofddomein. Omdat duizenden studenten en ontwikkelaars subdomeinen aanmaken onder hetzelfde overkoepelende Azure-domein (bijv. `*.northeurope.cloudapp.azure.com`), raakt de wekelijkse limiet voor dit publieke achtervoegsel geregeld uitgeput.

### Hoe los je het meteen op?
Vraag tijdens oefeningen of het examen een testcertificaat aan via de Let's Encrypt staging server met de `--test-cert` (of `--staging`) optie in Certbot. De browser toont weliswaar nog een waarschuwing, maar de Apache HTTPS-configuratie functioneert technisch correct.

```bash
# ❌ FOUT: Productiecertificaat forceren wanneer de rate limit bereikt is
sudo certbot --apache -d dw2demo.northeurope.cloudapp.azure.com

# ✅ GOED: Gebruik de staging server om de rate-limit te omzeilen voor testen
sudo certbot --apache --test-cert -d dw2demo.northeurope.cloudapp.azure.com
# Herlaad Apache om het certificaat te activeren
sudo systemctl reload apache2
```
