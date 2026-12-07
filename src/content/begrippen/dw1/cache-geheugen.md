---
type: begrip
slug: "cache-geheugen"
titel: "Cachegeheugen"
beginletter: "C"
vak: "DW1"
semester: "SEM1"
gerelateerde_vakken: ["Computerarchitectuur", "Programmeren Gevorderd", "Web Development"]
tags: ["hardware", "cpu", "geheugen", "performantie"]
---

# Cachegeheugen

*Cachegeheugen is uiterst snel buffergeheugen dat zich rechtstreeks in de processor bevindt om veelgebruikte instructies en gegevens tijdelijk vast te houden. Het overbrugt het snelheidsverschil tussen de razendsnelle processor en het relatief trage werkgeheugen (RAM).*

### Over de vakken heen
Het architectuurprincipe van caching keert op elk niveau van IT terug: in **Web Development** cachen browsers stylesheets en afbeeldingen; in **Backend Development** cachen frameworks databasequeries (bijvoorbeeld via Redis of In-Memory Caching) om de database te ontlasten.

### Codevoorbeeld
```plaintext
CPU Registers (snelst/kleinst) <── L1 Cache <── L2 Cache <── L3 Cache <── RAM (traagst/grootst)
```
