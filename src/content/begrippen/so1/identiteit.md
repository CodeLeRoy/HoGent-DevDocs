---
type: begrip
slug: "identiteit"
titel: "Identiteit (Identity)"
beginletter: "I"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis 2", "Databanken"]
tags: ["oop", "objecttheorie"]
---

# Identiteit

Identiteit is de eigenschap die elk object uniek onderscheidt van alle andere objecten in het systeem, zelfs wanneer twee objecten exact dezelfde toestand (dezelfde waarden voor alle attributen) hebben. In het computergeheugen bezit elk object een uniek referentie-adres.

### Over de vakken heen
In **C#** vergelijk je identiteit via referentiegelijkheid (`object.ReferenceEquals` of standaard `==` bij klassen). In **relationele databanken** wordt identiteit nagebootst door middel van een unieke Primary Key (`id`).

### Codevoorbeeld
```csharp
var auto1 = new Auto { Merk = "Audi", Model = "A4" };
var auto2 = new Auto { Merk = "Audi", Model = "A4" };

// Zelfde toestand, maar verschillende identiteit!
bool zelfde = (auto1 == auto2); // Geeft false
```
