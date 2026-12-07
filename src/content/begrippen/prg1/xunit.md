---
type: begrip
slug: "xunit"
titel: "xUnit Framework"
beginletter: "X"
vak: "PRG1"
semester: "SEM2"
gerelateerde_vakken: ["Unit Testing", "C#", "DevOps"]
tags: ["xunit", "testing", "dotnet", "quality"]
---

# xUnit Framework

*xUnit is een modern open-source testframework voor .NET dat gebruikt wordt voor het schrijven en geautomatiseerd uitvoeren van unit tests. In plaats van klassieke setup- en teardown-attributen benut xUnit de standaard C#-constructor voor initialisatie en de `IDisposable`-interface voor het opruimen van testdata. Het integreert naadloos met de Visual Studio Test Explorer en ondersteunt parallelle testuitvoering.*

### Over de vakken heen
In software-ontwikkeling en **CI/CD** voert het command-line commando `dotnet test` automatisch alle xUnit-projecten uit tijdens automatische builds. Het sluit nauw aan bij testframeworks in andere ecosystemen zoals JUnit in Java en Jest in TypeScript.

### Codevoorbeeld
```csharp
using Xunit;

public class BestellingTests : IDisposable
{
    private Bestelling _bestelling;

    public BestellingTests()
    {
        // Constructor fungeert als test-setup
        _bestelling = new Bestelling(DateTime.Now);
    }

    [Fact]
    public void Bestelling_NieuweInstantie_IsNietNull()
    {
        Assert.NotNull(_bestelling);
    }

    public void Dispose()
    {
        // Ruimt resources op na afloop van de test
    }
}
```
