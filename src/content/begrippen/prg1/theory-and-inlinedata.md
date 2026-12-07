---
type: begrip
slug: "theory-and-inlinedata"
titel: "Theory & InlineData (xUnit)"
beginletter: "T"
vak: "PRG1"
semester: "SEM2"
gerelateerde_vakken: ["Unit Testing", "C#"]
tags: ["testing", "xunit", "datagedreven-testen"]
---

# Theory & InlineData (xUnit)

*In xUnit markeert het attribuut `[Theory]` een datagedreven unit test die meerdere keren wordt uitgevoerd met verschillende sets van argumenten. Met behulp van een of meer `[InlineData(...)]`-attributen worden de specifieke testparameters aan de testmethode meegegeven. Dit stelt ontwikkelaars in staat om zowel normale waarden als grenswaarden en randgevallen grondig te testen zonder herhaling van testcode.*

### Over de vakken heen
In **NUnit** gebruikt men hiervoor het vergelijkbare `[TestCase]`-attribuut. Deze opzet is ideaal om combinatorische invoer en domeinvalidaties (zoals randwaarden voor leeftijden, ID's of prijzen) systematisch af te dekken.

### Codevoorbeeld
```csharp
[Theory]
[InlineData(0)]
[InlineData(-5)]
public void Product_OngeldigePrijs_GooitDomeinException(double ongeldigePrijs)
{
    Product p = new Product(1, "Boek", 10.0);
    Assert.Throws<BestellingException>(() => p.Prijs = ongeldigePrijs);
}
```
