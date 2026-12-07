---
type: begrip
slug: "strategy-pattern"
titel: "Strategy Pattern (GoF)"
beginletter: "S"
vak: "SO2"
semester: "SEM2"
gerelateerde_vakken: ["C#", "Architectuur"]
tags: ["Design Patterns", "GoF", "Strategy"]
---

# Strategy Pattern (GoF)

Een gedragspatroon dat een familie van algoritmen definieert, elk algoritme inkapselt in een afzonderlijke klasse, en ze onderling uitwisselbaar maakt at runtime. Hierdoor kan het specifieke gedrag van een object variëren onafhankelijk van de clients die het gebruiken.

### Over de vakken heen
In C# zie je dit onder meer terug bij sorting (het doorgeven van een `` `IComparer<T>` ``) of validatieregels. Het belichaamt het grondbeginsel *Composition over Inheritance*.

### Codevoorbeeld
```csharp
public interface IAanvalsStrategie
{
    void VoerAanvalUit();
}

public class ZwaardAanval : IAanvalsStrategie { public void VoerAanvalUit() => Console.WriteLine("Zwaardslag!"); }
public class BoogAanval : IAanvalsStrategie { public void VoerAanvalUit() => Console.WriteLine("Pijl afgeschoten!"); }

public class Ridder
{
    private IAanvalsStrategie _strategie;
    public Ridder(IAanvalsStrategie strategie) => _strategie = strategie;
    public void WisselWapen(IAanvalsStrategie nieuweStrategie) => _strategie = nieuweStrategie;
    public void ValAan() => _strategie.VoerAanvalUit();
}
```
