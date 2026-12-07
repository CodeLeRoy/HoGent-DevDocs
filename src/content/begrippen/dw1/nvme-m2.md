---
type: begrip
slug: "nvme-m2"
titel: "NVMe en M.2"
beginletter: "N"
vak: "DW1"
semester: "SEM1"
gerelateerde_vakken: ["Hardware", "Computerarchitectuur"]
tags: ["hardware", "opslag", "ssd", "pcie"]
---

# NVMe en M.2

*M.2 is een compacte vormfactor voor insteekkaarten op het moederbord, terwijl NVMe (Non-Volatile Memory Express) het snelle communicatieprotocol is dat rechtstreeks over de PCI-Express bus communiceert. Samen zorgen ze voor aanzienlijk hogere doorvoersnelheden (boven 3500 MB/s) dan de traditionele SATA-standaard.*

### Over de vakken heen
De extreme I/O-snelheden van NVMe SSD's reduceren laadtijden van zware ontwikkelomgevingen (zoals Visual Studio) drastisch en versnellen het indexeren en ophalen van data in lokale databasesystemen tijdens zware tests.

### Codevoorbeeld
```plaintext
SATA SSD: max ~550 MB/s (gebonden aan SATA-controller)
NVMe M.2 SSD: 3500+ MB/s (rechtstreeks over PCIe-busbanen)
```
