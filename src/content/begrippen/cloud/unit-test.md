---
type: begrip
slug: "unit-test"
titel: "Unit Test"
beginletter: "U"
vak: "CLOUD"
semester: "SEM3"
gerelateerde_vakken: ["C#", "Testing"]
tags: ["kwaliteit", "xunit", "testing", "mocking"]
---

# Unit Test

*Een geautomatiseerde test die de kleinste testbare eenheid van code (zoals een individuele methode of klasse) geïsoleerd van externe afhankelijkheden toetst op correcte werking. Externe services zoals databases of HTTP-clients worden hierbij vervangen door mocks of stubs.*

### Over de vakken heen
In **C#** schrijf je unit tests met frameworks zoals **xUnit** of NUnit volgens het *Arrange-Act-Assert* (AAA) patroon. Ze draaien duizenden keren per minuut zonder netwerk- of cloudvertraging.

### Codevoorbeeld
```csharp
public class PriceQuoteCalculatorTests
{
    [Fact]
    public void CalculateTotal_WithDomesticDelivery_AppliesStandardRate()
    {
        // Arrange
        var calculator = new PriceQuoteCalculator();

        // Act
        var result = calculator.Calculate("BE", 2.5);

        // Assert
        Assert.Equal(8.50m, result);
    }
}
```
