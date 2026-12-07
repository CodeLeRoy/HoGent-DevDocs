---
type: error
slug: "so1-erd-redundante-relaties"
foutcode: "ERD_REDUNDANT_RELATIONSHIP"
titel: "Redundante relatielijnen tussen indirect verbonden entiteiten"
vak: "SO1"
semester: "SEM1"
gerelateerde_begrippen: ["redundantie", "erd", "relaties"]
tags: ["erd", "normalisatie", "examenvalkuil"]
---

# ERD_REDUNDANT_RELATIONSHIP

### Waarom gebeurt dit?
Wanneer een gebruiker kan navigeren van `Klant` naar `Bestelling` en van `Bestelling` naar `Bestellijn (Item)`, trekken studenten vaak nog een directe relatielijn tussen `Klant` en `Item`. Dit is overbodig (redundant): alle bestelde items van een klant zijn al bereikbaar via de orders. Redundante relaties leiden tot synchronisatiefouten en onnodige foreign keys.

### Hoe los je het meteen op?
Ga na of het gewenste pad al kan worden afgeleid via tussenliggende tabellen. Zo ja, verwijder de directe dwarsverbinding.

❌ **Fout:**
```text
[Klant] ------ [Bestelling] ------ [Item]
   \                                 /
    \-------- (ordered by) ---------/  <-- REDUNDANT!
```

✅ **Goed:**
```text
[Klant] 1 ------- * [Bestelling] 1 ------- * [Item]
(Data over welke klant welk item kocht, wordt via Bestelling opgehaald.)
```
