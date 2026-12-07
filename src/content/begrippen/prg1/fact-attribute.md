---
type: begrip
slug: "fact-attribute"
titel: "Fact (xUnit)"
beginletter: "F"
vak: "PRG1"
semester: "SEM2"
gerelateerde_vakken: ["Unit Testing", "C#"]
tags: ["testing", "xunit", "attributen"]
---

# Fact (xUnit)

*In het testframework xUnit markeert het attribuut `[Fact]` een parameterloze testmethode die een vaste aanname of invariant verifieert. De Visual Studio Test Explorer herkent deze methode automatisch als een uitvoerbare testcase die altijd onder exact dezelfde condities moet slagen. Het wordt ingezet voor standaard scenario's die geen wisselende invoerwaarden vereisen.*

### Over de vakken heen
In andere testframeworks zoals **NUnit** heet dit `[Test]` en in **MSTest** `[TestMethod]`. In **CI/CD**-testrapporten wordt elke afzonderlijke `[Fact]` als een unieke teststap geregistreerd.

### Codevoorbeeld
```csharp
[Fact]
public void Calculator_Optellen_GeeftJuisteSom()
{
    var calc = new Calculator();
    int resultaat = calc.Add(3, 4);
    Assert.Equal(7, resultaat);
}
```
