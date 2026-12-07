---
type: begrip
slug: "ext4"
titel: "ext4"
beginletter: "E"
vak: "DW1"
semester: "SEM1"
gerelateerde_vakken: ["Besturingssystemen", "DevOps"]
tags: ["bestandssystemen", "linux", "opslag"]
---

# ext4

*ext4 (Fourth Extended Filesystem) is het standaard journaling bestandssysteem voor Linux-distributies. Het kenmerkt zich door hoge betrouwbaarheid, ondersteuning voor gigantische volumes en bestanden (tot 16 TiB), en robuuste POSIX-toegangsrechten.*

### Over de vakken heen
Bij het deployen van webapplicaties naar Linux-cloudservers (AWS, Azure) of bij het werken met Docker containers draait de onderliggende virtuele schijf vrijwel altijd op ext4, wat directe gevolgen heeft voor bestandspermissies (`chmod`).

### Codevoorbeeld
```bash
# Bekijk bestandssystemen en partitietypes in Linux
df -T
```
