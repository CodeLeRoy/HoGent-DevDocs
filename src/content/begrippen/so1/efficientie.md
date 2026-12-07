---
type: begrip
slug: "efficientie"
titel: "Efficiëntie (Efficiency)"
beginletter: "E"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Gevorderd 1", "Databanken"]
tags: ["kwaliteitsfactoren", "performantie"]
---

# Efficiëntie

Efficiëntie is een externe kwaliteitsfactor die aangeeft hoe zuinig een systeem omgaat met hardware- en netwerkmiddelen zoals processorkracht, geheugengebruik en bandbreedte. Bij mobiele toepassingen weegt dit direct door in batterij- en dataverbruik.

### Over de vakken heen
In **Databanken** bewaak je efficiëntie door het creëren van indexen op veelgebruikte foreign keys en het vermijden van onnodige `FULL TABLE SCANS` of redundante dataladingen.

### Codevoorbeeld
```csharp
// Efficiëntie: Alleen benodigde data inladen om geheugen te sparen
var actieveLeden = context.Leden
                          .Where(l => l.IsActief)
                          .Select(l => new { l.Id, l.Naam })
                          .ToList();
```
