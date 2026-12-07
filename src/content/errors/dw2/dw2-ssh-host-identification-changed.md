---
type: error
slug: "dw2-ssh-host-identification-changed"
foutcode: "WARNING: REMOTE HOST IDENTIFICATION HAS CHANGED!"
titel: "SSH Host Key Verification Failed (Man-in-the-Middle waarschuwing)"
vak: "DW2"
semester: "SEM2"
gerelateerde_begrippen: ["ssh", "virtualbox", "azure"]
tags: ["ssh", "known-hosts", "security", "linux"]
---

# WARNING: REMOTE HOST IDENTIFICATION HAS CHANGED!

### Waarom gebeurt dit?
Bij de eerste SSH-verbinding slaat de client de unieke cryptografische vingerafdruk (fingerprint) van de server op in het bestand `known_hosts`. Wanneer je virtuele machine (op VirtualBox of Azure) opnieuw wordt geïnstalleerd, genereert de SSH-daemon een nieuw sleutelpaar. De client merkt op dat de host-key op hetzelfde IP-adres/poort niet meer overeenkomt en weigert de verbinding om een man-in-the-middle-aanval te voorkomen.

### Hoe los je het meteen op?
Verwijder de verouderde regel (aangegeven met het regelnummer in de foutmelding, bijv. regel 3) uit je lokale `known_hosts`-bestand op je Windows-host.

```text
:: ❌ FOUT: Blindelings blijven proberen verbinden zonder de sleutel aan te passen
ssh student@127.0.0.1 -p 2222
:: Geeft direct: Host key verification failed.

:: ✅ GOED: Open het known_hosts bestand in Notepad en wis de bewuste regel
notepad %USERPROFILE%\.ssh\known_hosts
:: (Verwijder de vermelde regel, sla op, en maak opnieuw verbinding)
ssh student@127.0.0.1 -p 2222
:: Bevestig de nieuwe fingerprint met 'yes'
```
