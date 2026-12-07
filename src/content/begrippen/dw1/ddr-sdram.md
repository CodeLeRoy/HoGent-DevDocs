---
type: begrip
slug: "ddr-sdram"
titel: "DDR SDRAM"
beginletter: "D"
vak: "DW1"
semester: "SEM1"
gerelateerde_vakken: ["Computerarchitectuur"]
tags: ["hardware", "ram", "geheugen"]
---

# DDR SDRAM

*DDR SDRAM (Double Data Rate Synchronous Dynamic RAM) is de industriestandaard voor primair werkgeheugen waarbij per klokcyclus twee keer data wordt getransporteerd (zowel op de opgaande als neergaande flank). Opeenvolgende generaties (DDR3, DDR4, DDR5) werken met hogere snelheden en lagere voltages, maar zijn onderling fysiek en elektrisch niet compatibel.*

### Over de vakken heen
Begrip van geheugenarchitectuur verklaart waarom applicaties in productie plots traag worden wanneer er sprake is van *memory leaks* in objectgeoriënteerde code: zodra het fysieke DDR-geheugen vol raakt, moet het besturingssysteem *swappen* naar de schijf, wat een enorme prestatiedaling veroorzaakt.

### Codevoorbeeld
```plaintext
Kloksignaal:       ┌─┐ ┌─┐ ┌─┐
SDR Data:          █   █   █     (1 overdracht per cyclus)
DDR Data:          ██ ██ ██      (2 overdrachten per cyclus)
```
