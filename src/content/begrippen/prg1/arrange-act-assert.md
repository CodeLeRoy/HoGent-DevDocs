---
type: begrip
slug: "arrange-act-assert"
titel: "Arrange-Act-Assert (AAA)"
beginletter: "A"
vak: "PRG1"
semester: "SEM2"
gerelateerde_vakken: ["Unit Testing", "Software Engineering"]
tags: ["testing", "xunit", "aaa", "best-practices"]
---

# Arrange-Act-Assert (AAA)

*Arrange-Act-Assert is een standaard ontwerppatroon voor het structureren van geautomatiseerde unit tests. In de **Arrange**-stap initialiseer je alle vereiste objecten en testdata; in de **Act**-stap voer je de specifieke testbewerking uit; en in de **Assert**-stap controleer je of het werkelijke resultaat gelijk is aan de verwachte toestand. Deze heldere scheiding garandeert dat tests leesbaar, deterministisch en eenvoudig te debuggen zijn.*

### Over de vakken heen
Het AAA-patroon is universeel en geldt evengoed in **JavaScript/TypeScript** (Jest, Cypress, Vitest) en **Python** (PyTest). In **UML**-sequentiediagrammen correspondeert de Act-fase doorgaans met het centrale bericht dat naar het doelsysteem gestuurd wordt.

### Codevoorbeeld
```csharp
[Fact]
public void Prijs_MetKorting_RetourneertJuisteWaarde()
{
    // Arrange
    Bestelling bestelling = new Bestelling(DateTime.Now);
    bestelling.VoegProductToe(new Product(1, "Boek", 50.0), 1);

    // Act
    double totaal = bestelling.BerekenTotaal();

    // Assert
    Assert.Equal(50.0, totaal);
}
```
