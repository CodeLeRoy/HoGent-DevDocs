---
type: error
slug: "so1-uml-ontbrekende-minimum-multipliciteit"
foutcode: "UML_MISSING_MINIMUM_CARDINALITY"
titel: "Vergeten van minimumkardinaliteit in een UML-klassendiagram"
vak: "SO1"
semester: "SEM1"
gerelateerde_begrippen: ["klassendiagram", "multipliciteit", "uml"]
tags: ["uml", "klassendiagram", "examenvalkuil"]
---

# UML_MISSING_MINIMUM_CARDINALITY

### Waarom gebeurt dit?
In ERD's mag een multipliciteit soms vereenvoudigd worden tot enkel het maximum (`1` of `*`). Studenten passen deze gewoonte foutief toe op **UML-klassendiagrammen**, waar het noteren van zowel minimum als maximum (`1..1`, `0..1`, `0..*`, `1..*`) verplicht is om de implementatiestructuur (zoals nullable properties of verplichte lijsten) ondubbelzinnig vast te leggen.

### Hoe los je het meteen op?
Noteer bij elk uiteinde van een associatie in een klassendiagram altijd twee getallen gescheiden door twee punten (`min..max`).

❌ **Fout (in UML):**
```text
[Auto] * ---------------------------- 1 [Merk]
```

✅ **Goed (in UML):**
```text
[Auto] 0..* ----------------------- 1..1 [Merk]
```
