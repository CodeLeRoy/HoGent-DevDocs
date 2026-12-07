---
type: cheatsheet
slug: "linux-commands"
titel: "Linux CLI Commands Cheat Sheet"
vak: "DW2"
semester: "SEM2"
gerelateerde_vakken: ["DW1", "CLOUD"]
tags: ["linux", "bash", "cli", "apache", "ssh", "docker", "systeembeheer"]
---

# Linux CLI Commands Cheat Sheet

Compleet overzicht van alle essentiële Linux-commando's uit **Datacommunicatie & Werkomgeving 2 (`DW2`)**, gegroepeerd per domein met korte omschrijving en praktisch voorbeeld.

---

## 1. Bestanden & Navigeren

| Commando | Omschrijving | Voorbeeld |
| :--- | :--- | :--- |
| `pwd` | Toont het huidige volledige werkpad (*print working directory*) | `pwd` |
| `ls` | Lijst bestanden en mappen op (`-l` detail, `-a` verborgen, `-h` leesbare groottes) | `ls -lah /var/www` |
| `cd` | Wisselt van werkmap (`..` omhoog, `~` home-map, `-` vorige map) | `cd /etc/apache2/sites-available` |
| `mkdir` | Maakt een nieuwe map aan (`-p` maakt ook ontbrekende bovenliggende mappen) | `mkdir -p ~/projects/webapp/logs` |
| `cp` | Kopieert bestanden of mappen (`-r` recursief voor mappen) | `cp -r site/ site-backup/` |
| `mv` | Verplaatst of hernoemt bestanden en mappen | `mv index.old.html index.html` |
| `rm` | Verwijdert bestanden of mappen (`-r` recursief, `-f` zonder bevestiging) | `rm -rf build/` |
| `file` | Bepaalt het bestandstype op basis van inhoud (niet enkel extensie) | `file deploy.sh` |
| `find` | Zoekt bestanden en mappen op naam, type, grootte of datum | `find /var/www -name "*.conf"` |
| `du` | Toont schijfgebruik van mappen (`-s` samenvatting, `-h` leesbaar) | `du -sh /var/log/*` |

---

## 2. Tekstverwerking & Zoeken

| Commando | Omschrijving | Voorbeeld |
| :--- | :--- | :--- |
| `cat` | Toont de volledige inhoud van één of meerdere bestanden in de terminal | `cat /etc/hosts` |
| `less` | Opent grote tekstbestanden interactief (vooruit én achteruit bladeren, `q` om te stoppen) | `less /var/log/apache2/error.log` |
| `more` | Toont een bestand pagina per pagina (eenvoudige pager) | `more README.md` |
| `head` | Toont de eerste regels van een bestand (standaard 10, `-n` voor aantal) | `head -n 20 access.log` |
| `tail` | Toont de laatste regels van een bestand (`-f` volgt live updates) | `tail -f /var/log/syslog` |
| `nano` | Gebruiksvriendelijke terminal-teksteditor (`Ctrl+O` opslaan, `Ctrl+X` afsluiten) | `sudo nano /etc/nginx/nginx.conf` |
| `echo` | Drukt tekst of een omgevingsvariabele af naar stdout (of naar een bestand) | `echo "APP_ENV=prod" > .env` |
| `grep` | Zoekt tekstregels op patroon (`-i` hoofdletterongevoelig, `-r` recursief, `-E` RegEx) | `grep -rn "ERROR" /var/log/app/` |
| `cut` | Knipt kolommen of velden uit tekstregels (`-d` scheidingsteken, `-f` veldnummer) | `cut -d':' -f1 /etc/passwd` |
| `sort` | Sorteert tekstregels alfabetisch of numeriek (`-n` numeriek, `-r` omgekeerd, `-u` uniek) | `sort -u domains.txt` |
| `wc` | Telt regels (`-l`), woorden (`-w`) en bytes/karakters (`-c`) | `wc -l access.log` |

---

## 3. Rechten, Gebruikers & Shell-hulp

| Commando | Omschrijving | Voorbeeld |
| :--- | :--- | :--- |
| `sudo` | Voert een commando uit met beheerdersrechten (`root`) | `sudo apt update` |
| `chmod` | Wijzigt bestandspermissies (octaal of symbolisch, bijv. `+x` uitvoerbaar maken) | `chmod +x backup.sh` of `chmod 644 index.html` |
| `chown` | Wijzigt eigenaar en groep van een bestand of map (`-R` recursief) | `sudo chown -R www-data:www-data /var/www/site` |
| `alias` | Maakt een korte snelkoppeling voor een langer commando | `alias ll="ls -lah"` |
| `history` | Toont de lijst met eerder uitgevoerde terminalcommando's | `history \| grep docker` |
| `man` | Opent de volledige handleiding (*manual page*) van een commando | `man chmod` |
| `tldr` | Toont beknopte, praktijkgerichte voorbeelden voor een commando | `tldr find` |
| `exit` | Sluit de huidige shell- of SSH-sessie af | `exit` |

---

## 4. Systeem, Pakketten & Processen

| Commando | Omschrijving | Voorbeeld |
| :--- | :--- | :--- |
| `apt` | Pakketbeheerder op Debian/Ubuntu voor installeren en updaten van software | `sudo apt update && sudo apt install -y apache2` |
| `systemctl` | Beheert systemd-services (`start`, `stop`, `restart`, `reload`, `status`, `enable`) | `sudo systemctl reload apache2` |
| `top` | Toont live CPU-, geheugenverbruik en actieve processen (`q` om te stoppen) | `top` |
| `free` | Toont beschikbaar en gebruikt RAM- en swap-geheugen (`-h` in MiB/GiB) | `free -h` |
| `date` | Toont de huidige systeemdatum en -tijd | `date "+%Y-%m-%d %H:%M:%S"` |
| `timedatectl` | Bekijkt en configureert tijdzone en NTP-tijdsynchronisatie | `sudo timedatectl set-timezone Europe/Brussels` |
| `reboot` | Herstart het Linux-systeem op een veilige manier | `sudo reboot` |
| `poweroff` | Sluit het Linux-systeem volledig af | `sudo poweroff` |

---

## 5. Netwerk, SSH & Versiebeheer

| Commando | Omschrijving | Voorbeeld |
| :--- | :--- | :--- |
| `ssh` | Maakt een versleutelde remote terminalsessie met een server | `ssh student@20.101.42.10` |
| `ssh-keygen` | Genereert een publiek/privé SSH-sleutelpaar voor wachtwoordloos inloggen | `ssh-keygen -t ed25519 -C "voornaam.naam@student.hogent.be"` |
| `scp` | Kopieert bestanden versleuteld over SSH tussen lokaal en remote (`-r` voor mappen) | `scp -r ./dist student@server:/var/www/app/` |
| `wget` | Downloadt bestanden rechtstreeks vanaf een HTTP/HTTPS-URL | `wget https://example.com/archive.tar.gz` |
| `netstat` | Toont actieve netwerkverbindingen en luisterende TCP/UDP-poorten | `sudo netstat -tulnp` |
| `nslookup` | Voert DNS-opzoekingen uit (domeinnaam naar IP-adres en DNS-records) | `nslookup hogent.be` |
| `git` | Gedistribueerd versiebeheer voor het clonen, pullen en deployen van code | `git pull origin main` |

---

## 6. Webserver (Apache), SSL & Containers

| Commando | Omschrijving | Voorbeeld |
| :--- | :--- | :--- |
| `a2ensite` | Activeert een Apache Virtual Host-configuratie uit `/etc/apache2/sites-available/` | `sudo a2ensite mijn-site.conf` |
| `a2dissite` | Deactiveert een actieve Apache Virtual Host-configuratie | `sudo a2dissite 000-default.conf` |
| `a2enmod` | Schakelt een Apache-module in (bv. `rewrite`, `ssl`, `proxy`, `proxy_http`) | `sudo a2enmod rewrite ssl` |
| `certbot` | Vraagt gratis Let's Encrypt TLS/HTTPS-certificaten aan en vernieuwt ze automatisch | `sudo certbot --apache -d app.example.be` |
| `docker` | Bouwt, start, inspecteert en beheert containers en images | `docker ps -a` / `docker compose up -d` |

---

## Handige Combinaties met Pipes & Redirection

```bash
# Toon de 10 meest voorkomende IP-adressen in het Apache access-log
cut -d' ' -f1 /var/log/apache2/access.log | sort | uniq -c | sort -nr | head -n 10

# Controleer of Apache draait en op poorten 80/443 luistert
sudo systemctl status apache2 --no-pager && sudo netstat -tulnp | grep apache2

# Zoek alle .conf-bestanden waarin ProxyPass voorkomt
grep -rn "ProxyPass" /etc/apache2/sites-available/
```
