---
type: begrip
slug: "adresbus"
titel: "Adresbus"
beginletter: "A"
vak: "DW1"
semester: "SEM1"
gerelateerde_vakken: ["Computerarchitectuur", "Programmeren Gevorderd"]
tags: ["hardware", "moederbord", "cpu", "geheugen"]
---

# Adresbus

*De adresbus is de fysieke set van parallelle koperen banen op het moederbord die de CPU gebruikt om aan te wijzen op welke geheugenlocatie gegevens gelezen of geschreven moeten worden. De breedte van de adresbus (bijvoorbeeld 32-bit of 64-bit) bepaalt direct hoeveel RAM-geheugen een computer maximaal kan adresseren.*

### Over de vakken heen
In hogere programmeertalen zoals **C#** merk je de adresbus indirect via pointers en architectuur-targets (`x86` vs. `x64`). Een 32-bit programma kan door de adresbusbreedte maximaal 4 GiB geheugen aanspreken, terwijl een 64-bit build virtueel een astronomische geheugenruimte heeft.

### Codevoorbeeld
```plaintext
CPU (verzendt geheugenadres via 64-bits adresbus) ──> Geheugencontroller (RAM)
```
