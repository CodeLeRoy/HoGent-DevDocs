---
type: begrip
slug: "code-coverage"
titel: "Code Coverage"
beginletter: "C"
vak: "PRG1"
semester: "SEM2"
gerelateerde_vakken: ["Unit Testing", "DevOps & CI/CD"]
tags: ["testing", "quality-assurance", "visual-studio"]
---

# Code Coverage

*Code coverage is een kwantitatieve kwaliteitsmetriek die aangeeft welk percentage van de broncode (instructies, regels of vertakkingen) daadwerkelijk wordt doorlopen tijdens het uitvoeren van een testsuite. Het helpt programmeurs om ongeteste codepaden, ontbrekende randvoorwaarden of vergeten validaties op te sporen. Een hoge dekking verlaagt het risico op regressiefouten bij refactoring aanzienlijk.*

### Over de vakken heen
In **CI/CD**-pipelines (zoals GitHub Actions of Azure DevOps) wordt code coverage geautomatiseerd gecontroleerd als kwaliteitsvoorwaarde vóór het samenvoegen van pull requests in **Git**.

### Codevoorbeeld
```csharp
// Visual Studio Test Explorer -> Analyze Code Coverage for All Tests
// Valideert getters, setters en logische vertakkingen voor 100% line coverage
[Fact]
public void Product_Id_Wijziging_DektPropertyAf()
{
    Product p = new Product(10, "Monitor", 199.99);
    p.Id = 20;
    Assert.Equal(20, p.Id);
}
```
