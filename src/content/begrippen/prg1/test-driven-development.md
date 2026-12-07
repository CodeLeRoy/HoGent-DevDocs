---
type: begrip
slug: "test-driven-development"
titel: "Test-Driven Development (TDD)"
beginletter: "T"
vak: "PRG1"
semester: "SEM2"
gerelateerde_vakken: ["Unit Testing", "Software Engineering", "Agile"]
tags: ["tdd", "testing", "red-green-refactor", "agile"]
---

# Test-Driven Development (TDD)

*Test-Driven Development is een ontwikkelmethode waarbij ontwikkelaars geautomatiseerde tests schrijven vóórdat ze de productiecode implementeren. Het proces volgt de herhaalde **Red-Green-Refactor** cyclus: schrijf eerst een falende test (Red), schrijf vervolgens net genoeg code om de test te doen slagen (Green), en schoon de code daarna op zonder het gedrag te wijzigen (Refactor). TDD resulteert in modulaire code met een van nature hoge testdekking.*

### Over de vakken heen
In **Agile/Scrum** functioneren TDD-tests als levende documentatie en acceptatietests: ze bewijzen te allen tijde dat het systeem conform de opgestelde requirements functioneert.

### Codevoorbeeld
```csharp
// Stap 1 (Red): Schrijf test die initieel faalt
[Fact]
public void BerekenKorting_NegatiefBedrag_GooitException()
{
    var kassa = new Kassa();
    Assert.Throws<ArgumentOutOfRangeException>(() => kassa.BerekenKorting(-10));
}

// Stap 2 (Green): Schrijf minimale implementatie om te slagen
public decimal BerekenKorting(decimal bedrag)
{
    if (bedrag < 0) throw new ArgumentOutOfRangeException();
    return bedrag * 0.10m;
}
```
