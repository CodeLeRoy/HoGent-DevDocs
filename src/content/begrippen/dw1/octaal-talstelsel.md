---
type: begrip
slug: "octaal-talstelsel"
titel: "Octaal talstelsel"
beginletter: "O"
vak: "DW1"
semester: "SEM1"
gerelateerde_vakken: ["Besturingssystemen", "Beveiliging"]
tags: ["talstelsels", "linux", "permissies"]
---

# Octaal talstelsel

*Het octale talstelsel is een achttallig stelsel met grondtal 8 dat uitsluitend de cijfers 0 t/m 7 gebruikt. Omdat één octaal cijfer exact 3 binaire bits representeert (\(2^3 = 8\)), leent het zich perfect voor het compact noteren van de driedelige POSIX-bestandsrechten (lezen, schrijven, uitvoeren) in Linux.*

### Over de vakken heen
In **Linux-systeembeheer** worden permissies bijna uitsluitend in octale getallen uitgedrukt: het binaire patroon `111` (rwx) staat gelijk aan octaal `7`, terwijl `101` (r-x) overeenkomt met octaal `5`.

### Codevoorbeeld
```plaintext
Binair:  111   101   101
         rwx   r-x   r-x
Octaal:   7     5     5   ──> chmod 755 script.sh
```
