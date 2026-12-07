---
type: error
slug: "dw2-azure-out-of-memory-swap"
foutcode: "Out of memory: Kill process (OOM Killer) / apt upgrade crasht"
titel: "Linux VM crasht door ontbrekend SWAP-geheugen op Azure (B1ls)"
vak: "DW2"
semester: "SEM2"
gerelateerde_begrippen: ["swap", "apt", "azure"]
tags: ["azure", "swap", "memory", "waagent"]
---

# Out of memory: Kill process (OOM Killer) / apt upgrade crasht

### Waarom gebeurt dit?
Om binnen het studentenbudget van Azure te blijven, wordt een goedkope VM-grootte gekozen zoals `Standard_B1ls` met slechts 0,5 GiB (circa 391 MiB effectief) RAM. Standaard Azure Linux-images hebben geen swapruimte ingeschakeld. Zware bewerkingen zoals het compileren van code of `sudo apt upgrade` verbruiken meer werkgeheugen dan beschikbaar is, waardoor de Linux-kernel via de OOM-killer processen hardhandig afbreekt of de machine volledig vastloopt.

### Hoe los je het meteen op?
Configureer swapruimte op de snelle tijdelijke schijf van Azure via het configuratiebestand `/etc/waagent.conf` en herstart de VM.

```bash
# 1. Pas de Azure Agent configuratie aan
sudo nano /etc/waagent.conf

# 2. Wijzig de volgende drie regels:
# ❌ FOUT:
ResourceDisk.EnableSwap=n
ResourceDisk.SwapSizeMB=0

# ✅ GOED:
ResourceDisk.Format=y
ResourceDisk.EnableSwap=y
ResourceDisk.SwapSizeMB=1500

# 3. Herstart de machine en verifieer
sudo reboot
# Na opnieuw inloggen controleren:
free -h
# Swap toont nu ca. 1.5Gi beschikbaar
```
