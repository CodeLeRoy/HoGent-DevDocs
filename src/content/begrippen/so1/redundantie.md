---
type: begrip
slug: "redundantie"
titel: "Redundantie"
beginletter: "R"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Databanken"]
tags: ["erd", "normalisatie", "kwaliteitsfactoren"]
---

# Redundantie

Redundantie is het meermaals of overtollig opslaan van dezelfde gegevens in een databank of klassemodel. Redundantie leidt onherroepelijk tot verspilling van opslagruimte en gevaarlijke datainconsistenties wanneer gegevens op de ene plaats wel en op de andere niet worden bijgewerkt.

### Over de vakken heen
In **Databanken** elimineer je redundante kolommen via normalisatie en vermijd je redundante relatielijnen (bijvoorbeeld een directe pijl tussen Klant en Item als er al een tussenschakel via Order bestaat).

### Codevoorbeeld
```text
Inconsistentie door redundantie:
Rij 1: [Boek: "De Gremlins"   | Auteur: "Roald Dahl"]
Rij 2: [Boek: "De Heksen"      | Auteur: "Roald Daal"] <-- Typefout leidt tot inconsistentie
```
