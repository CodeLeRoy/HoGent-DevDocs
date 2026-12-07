---
type: error
slug: "dw2-regex-greedy-overmatching"
foutcode: "Overmatching door greedy quantifier (r.+d matcht hele regel)"
titel: "RegEx matcht te veel tekst door gulzige (greedy) kwantoren"
vak: "DW2"
semester: "SEM2"
gerelateerde_begrippen: ["reguliere-expressie", "backreference"]
tags: ["regex", "greedy", "pcre", "validatie"]
---

# Overmatching door greedy quantifier (r.+d matcht hele regel)

### Waarom gebeurt dit?
Reguliere expressies zijn standaard "greedy" (gulzig). Kwantoren zoals `.*` of `.+` matchen zo lang mogelijk tot aan het laatste voorkomen van het sluitende karakter in plaats van het eerste. Bij het doorzoeken van `"ik red het rood rashondje"` met het patroon `r.+d` matcht de expressie niet de afzonderlijke woorden `"red"` en `"rood"`, maar slikt deze de hele reeks `"red het rood rashond"` in één keer in.

### Hoe los je het meteen op?
Beperk de match door een uitgesloten karakterklasse (`[^...]`) of woordkarakters (`\w`) te gebruiken in plaats van de allesomvattende punt (`.`).

```text
# Ingangstekst: "ik red het rood rashondje"

# ❌ FOUT (matcht de hele zin van de eerste 'r' tot de laatste 'd'):
r.+d
# Resultaat: "red het rood rashond"

# ✅ GOED (beperkt de match tot woordtekens of karakters zonder 'd'):
r\w+?d
# of:
r[^rd\s]+d
# Resultaat: afzonderlijke matches voor "red" en "rood"
```
