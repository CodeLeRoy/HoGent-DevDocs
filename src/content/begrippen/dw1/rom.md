---
type: begrip
slug: "rom"
titel: "ROM (Read-Only Memory)"
beginletter: "R"
vak: "DW1"
semester: "SEM1"
gerelateerde_vakken: ["Hardware", "Computerarchitectuur"]
tags: ["hardware", "firmware", "geheugen"]
---

# ROM (Read-Only Memory)

*ROM is niet-vluchtig (non-volatile) geheugen waarvan de inhoud bewaard blijft wanneer de computer wordt uitgeschakeld. Het wordt op het moederbord gemonteerd om de opstartfirmware (het BIOS of UEFI) veilig en permanent te bewaren.*

### Over de vakken heen
ROM-geheugen vormt de basis van *firmware-engineering* en Internet-of-Things (IoT) apparaten, waar gecompileerde software rechtstreeks op flash-ROM-geheugenchips van microcontrollers (zoals Arduino of ESP32) wordt geschreven.

### Codevoorbeeld
```plaintext
Stroom UIT ──> ROM behoudt UEFI-code ──> Stroom AAN ──> Code wordt gelezen (Shadow RAM)
```
