---
type: begrip
slug: "polymorfisme"
titel: "Polymorfisme (Polymorphism / GRASP)"
beginletter: "P"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis 2", "Programmeren Gevorderd 1", "SO2", "C#", "UML/ERD", "TypeScript"]
tags: ["oop", "polymorfisme", "grasp"]
---

# Polymorfisme (Polymorphism / GRASP)

Polymorfisme (letterlijk "veelvormigheid") is het objectgeoriënteerde vermogen om objecten van verschillende afgeleide klassen uniform aan te spreken via een gemeenschappelijke interface of basisklasse, waarbij elk object op zijn eigen specifieke manier reageert op dezelfde methodeaanroep. De juiste uitwerking wordt pas tijdens runtime dynamisch geselecteerd. Binnen **GRASP (SO2)** stelt het Polymorphism-principe dat variaties in gedrag op basis van type moeten worden afgehandeld met polymorfe operaties in plaats van conditionele logica (zoals `if-else` of `switch`).

### Over de vakken heen
* **C# (PRGB / PRG1 / SO2):** Gerealiseerd via `virtual`/`override` methoden, abstracte klassen of interfaces. Zorgt ervoor dat je een `` `List<Figuur>` `` of `` `List<IBewoner>` `` kunt doorlopen zonder `switch-case` op het type.
* **Databaseontwerp (DB / EF Core):** Vertaalt zich bij ORM's naar overervingsstrategieën zoals Table-Per-Hierarchy (TPH) of Table-Per-Type (TPT).

### Codevoorbeeld
```csharp
// Voorbeeld via abstracte basisklasse (SO1)
List<Figuur> figuren = new List<Figuur> { new Cirkel(5), new Rechthoek(4, 6) };
foreach (Figuur fig in figuren) 
{
    Console.WriteLine(fig.BerekenOppervlakte()); // Polymorfe aanroep
}

// Voorbeeld via interface & GRASP Polymorphism (SO2)
public interface IBewoner { void MaakGeluid(); }
public class Ridder : IBewoner { public void MaakGeluid() => Console.WriteLine("Ten strijde!"); }
public class Prinses : IBewoner { public void MaakGeluid() => Console.WriteLine("Gegroet!"); }

// Geen switch-case nodig; polymorfisme kiest de juiste implementatie:
foreach (IBewoner b in bewoners) { b.MaakGeluid(); }
```
