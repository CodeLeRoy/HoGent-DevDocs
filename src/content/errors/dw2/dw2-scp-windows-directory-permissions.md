---
type: error
slug: "dw2-scp-windows-directory-permissions"
foutcode: "403 Forbidden / drwx------ permissies na scp -r"
titel: "Apache 403 Forbidden door overgenomen Windows-permissies via SCP"
vak: "DW2"
semester: "SEM2"
gerelateerde_begrippen: ["scp", "lamp-stack", "linux"]
tags: ["scp", "chmod", "apache", "permissions", "windows"]
---

# 403 Forbidden / drwx------ permissies na scp -r

### Waarom gebeurt dit?
Sinds versie 9.0 van OpenSSH op Windows vertaalt `scp -r` de Windows-rechten rechtstreeks naar het Linux-bestandssysteem. Hierdoor krijgen gekopieerde mappen op de Linux-server vaak de restrictieve rechten `drwx------` (enkel de eigenaar mag lezen en binnengaan). De Apache-webserver (draaiend onder de systeemgebruiker `www-data`) kan deze mappen niet binnengaan, waardoor de website onbereikbaar wordt met een HTTP 403 Forbidden fout.

### Hoe los je het meteen op?
Gebruik bij `scp -r` vanaf Windows altijd de optie `-O` (legacy SCP-protocol) of herstel de lees- en doorgangsrechten recursief op de Linux-server via `chmod`.

```bash
# ❌ FOUT (leidt tot drwx------ op de server):
scp -r ./html student@dw2demo.northeurope.cloudapp.azure.com:/var/www/html/

# ✅ GOED OPTIE 1: Gebruik de legacy vlag -O bij het kopiëren
scp -rO ./html student@dw2demo.northeurope.cloudapp.azure.com:/var/www/html/

# ✅ GOED OPTIE 2: Herstel de permissies achteraf direct op de Linux server
sudo chmod -R o+rX /var/www/html/
```
