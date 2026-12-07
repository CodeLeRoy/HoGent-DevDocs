---
type: begrip
slug: "object"
titel: "Object (Instantie)"
beginletter: "O"
vak: "PRGB"
semester: "SEM1"
gerelateerde_vakken: ["PRGC#", "UML", "WBD", "SO1", "Programmeren Basis 1", "Programmeren Basis 2"]
tags: ["oop", "instantie", "geheugen", "objecttheorie"]
---

# Object (Instantie)

Een **object** (of instantie) is een concrete, tastbare representatie van een concept (abstract of fysiek) die tijdens runtime in het werkgeheugen wordt gecreëerd op basis van een klasse-blauwdruk. Terwijl de klasse enkel in de broncode bestaat, bezit elk object tijdens de programma-uitvoering een eigen **toestand** (waarden van de attributen), vertoont het **gedrag** (methoden) en beschikt het over een unieke **identiteit** en levenscyclus. Objecten worden in C# aangemaakt met de operator `new`.

### Over de vakken heen
* **C# (PRGB):** Elk object erft uiteindelijk over van de basisklasse `System.Object` en leeft tijdens runtime op de *heap*.
* **UML/ERD (SO1):** Wordt in UML-objectdiagrammen getoond als een rechthoek met een **onderlijnde** naam en type, zoals `:Persoon`, `p1:Persoon` of `Gentse Feesten:Evenement`.
* **HTML/JS/TS (WEB1):** JavaScript is object-gebaseerd; objecten kunnen daar dynamisch properties krijgen zonder vooraf gedefinieerde klasse (`{ naam: "Jan", leeftijd: 20 }`).
* **SQL (DB):** Komt overeen met een specifieke datarij (record) in een databasetabel.

### Codevoorbeeld
```csharp
class Teller
{
    public int Waarde { get; set; }
}

// Aanmaken van twee verschillende objecten (instanties) van dezelfde klasse
Teller t1 = new Teller() { Waarde = 5 };
Teller t2 = new Teller() { Waarde = 10 };

Console.WriteLine(t1.Waarde); // 5
Console.WriteLine(t2.Waarde); // 10

// 'gentseFeesten' is een concreet object (instantie) van klasse Evenement (SO1)
Evenement gentseFeesten = new Evenement("Gentse Feesten 2025", 10);
```
