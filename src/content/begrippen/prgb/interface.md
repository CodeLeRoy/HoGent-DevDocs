---
type: begrip
slug: "interface"
titel: "Interface"
beginletter: "I"
vak: "PRGB"
semester: "SEM1"
gerelateerde_vakken: ["PRGC#", "UML", "WBD", "SO1", "Programmeren Basis 2", "Programmeren Gevorderd 1", "SO2", "C#", "TypeScript", "UML/ERD"]
tags: ["oop", "polymorfisme", "architectuur", "uml", "contract"]
---

# Interface

Een **interface** is een puur formeel contract in C# en OOP waarin wordt vastgelegd welke functionaliteiten (methodesignaturen, properties of events) een implementerende klasse moet aanbieden, zonder zelf implementatie of state te bevatten. Klassen die een interface implementeren verbinden zich ertoe om alle voorgeschreven functionaliteit uit te coderen. Interfaces maken abstractie, losse koppeling, polymorfisme en meervoudige contractimplementatie mogelijk.

### Over de vakken heen
* **C# (PRGB / PRG1 / SO2):** Namen van interfaces starten bij conventie met een hoofdletter `I` (zoals `IDisposable`, `` `IComparer<T>` ``, `IKortingStrategie` of `IStrijder`). Interfaces maken het mogelijk om multiple inheritance van gedrag te realiseren en polymorfe architecturen (zoals het State en Strategy pattern in **SO2**) op te zetten.
* **UML/ERD (SO1 / SO2):** In UML-klassendiagrammen wordt realisatie van een interface getekend als een stippellijn met een holle driehoekige pijlpunt en aangeduid met het stereotype `«interface»` (`<<Interface>>`) of met de "lollipop"-notatie.
* **HTML/JS/TS (WEB1 / WEB3):** TypeScript heeft een zeer rijk en veelgebruikt `interface`-mechanisme voor structurele typering (duck typing).
* **Git (DW1):** Bij softwareteams stelt een stabiele interface ontwikkelaars in staat om parallel aan verschillende Git-branches te werken zonder merge-conflicten in contracten.

### Codevoorbeeld
```csharp
// Definitie van de interface (PRGB)
public interface IFiguur
{
    void Teken();
}

public class Cirkel : IFiguur
{
    public void Teken() => Console.WriteLine("Cirkel wordt getekend.");
}

// Voorbeeld uit de kasteelsimulatie (SO2): overerving + interface-contract
public interface IStrijder
{
    void Strijd();
}

public class Ridder : Bewoner, IStrijder
{
    public Ridder(string naam) : base(naam) { }
    public void Strijd() => Console.WriteLine($"{Naam} trekt zijn zwaard!");
}
```
