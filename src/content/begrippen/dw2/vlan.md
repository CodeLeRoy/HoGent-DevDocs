---
type: begrip
slug: "vlan"
titel: "VLAN (Virtual Local Area Network)"
beginletter: "V"
vak: "DW2"
semester: "SEM2"
gerelateerde_vakken: ["Netwerken", "Security"]
tags: ["netwerken", "segmentatie", "switches"]
---

# VLAN (Virtual Local Area Network)

*Een virtuele opsplitsing van een fysiek netwerk waarbij meerdere logisch gescheiden broadcast-domeinen worden gecreëerd op dezelfde fysieke switch(es). Apparaten binnen verschillende VLAN's kunnen enkel met elkaar communiceren via een tussenliggende router of Layer-3 switch. Dit biedt verhoogde veiligheid en flexibel netwerkbeheer zonder dat er afzonderlijke bekabeling nodig is.*

### Over de vakken heen
In bedrijfsnetwerken en campussen (zoals HOGENT) worden studenten-WiFi, administratie en datacenter-servers op verschillende VLAN's geplaatst ter isolatie.

### Codevoorbeeld
```text
Fysieke Switch:
  ├─ Poorten 1-10:  VLAN 10 (Studenten:  192.168.10.0/24)
  └─ Poorten 11-20: VLAN 20 (Docenten:   192.168.20.0/24)
Communicatie tussen VLAN 10 en VLAN 20 vereist een router.
```
