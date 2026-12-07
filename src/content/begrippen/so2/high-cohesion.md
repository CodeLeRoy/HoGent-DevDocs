---
type: begrip
slug: "high-cohesion"
titel: "High Cohesion (GRASP)"
beginletter: "H"
vak: "SO2"
semester: "SEM2"
gerelateerde_vakken: ["C#", "Architectuur"]
tags: ["GRASP", "Kwaliteit", "Clean Code"]
---

# High Cohesion (GRASP)

Een GRASP-evaluatieprincipe dat stelt dat de verantwoordelijkheden van een klasse nauw verwant en sterk gefocust moeten zijn op één enkel doel. Klassen met hoge cohesie zijn eenvoudiger te begrijpen, te onderhouden en te hergebruiken omdat ze geen ongerelateerde taken op zich nemen.

### Over de vakken heen
Nauw verbonden met het **Single Responsibility Principle (SRP)** uit SOLID. Klassen die te veel doen (lage cohesie) worden vaak "God Objects" genoemd en moeten worden opgesplitst (bv. opslag scheiden van berekeningen).

### Codevoorbeeld
```csharp
// Hoge cohesie: klasse doet uitsluitend coördinaat-validatie en positie-wiskunde
public class Coordinate
{
    public int X { get; }
    public int Y { get; }
    public Coordinate(int x, int y) { X = x; Y = y; }
    public bool LigtBinnenRaster(int breedte, int hoogte) => X >= 0 && X < breedte && Y >= 0 && Y < hoogte;
}
```
