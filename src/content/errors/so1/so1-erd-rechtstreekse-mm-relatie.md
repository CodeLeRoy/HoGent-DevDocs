---
type: error
slug: "so1-erd-rechtstreekse-mm-relatie"
foutcode: "ERD_DIRECT_MANY_TO_MANY_DETECTED"
titel: "Rechtstreekse many-to-many relatie zonder tussentabel"
vak: "SO1"
semester: "SEM1"
gerelateerde_begrippen: ["many-to-many-relatie", "tussentabel", "erd"]
tags: ["erd", "examenvalkuil", "databanken"]
---

# ERD_DIRECT_MANY_TO_MANY_DETECTED

### Waarom gebeurt dit?
In een conceptueel of fysiek relationeel ERD wordt rechtstreeks een lijn met multipliciteit `*` naar `*` getrokken tussen twee entiteiten. Relationele databases kunnen dit technisch niet opslaan omdat een veld geen lijst van foreign keys kan bevatten zonder de eerste normaalvorm (atomiciteit) te schenden. Volgens de cursus is dit een van de zwaarst bestrafte fouten op het examen.

### Hoe los je het meteen op?
Vervang de rechtstreekse relatie door een **tussentabel (junction table)**. De twee oorspronkelijke entiteiten krijgen elk een `1`-op-`*` relatie naar deze nieuwe tussentabel, waarbij de tussentabel de Foreign Keys van beide entiteiten bevat.

❌ **Fout:**
```text
[TAAK] * ------------------------ * [WERKNEMER]
```

✅ **Goed:**
```text
[TAAK] 1 ------- * [TAAKVERDELING] * ------- 1 [WERKNEMER]

// Tussentabel Taakverdeling bevat:
// PK* ID (of samengestelde PK)
// FK* taak_id
// FK* werknemer_id
```
