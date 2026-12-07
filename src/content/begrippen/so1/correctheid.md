---
type: begrip
slug: "correctheid"
titel: "Correctheid (Correctness)"
beginletter: "C"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis 2", "Projectwerk 1"]
tags: ["kwaliteitsfactoren", "testen"]
---

# Correctheid

Correctheid is de belangrijkste externe kwaliteitsfactor en beschrijft de mate waarin een programma precies doet wat het volgens de specificaties moet doen. Correctheid rust op twee pijlers: **verificatie** ("bouwen we het ding juist volgens de spec?") en **validatie** ("bouwen we het juiste ding volgens de wens van de klant?").

### Over de vakken heen
In **Programmeren** en **Projectwerk** borg je correctheid door geautomatiseerde unittests te schrijven die randgevallen controleren en regressie voorkomen.

### Codevoorbeeld
```csharp
// Unittest om correctheid van een berekening te verifiëren
[Fact]
public void BerekenLoon_UrenMaalTarief_GeeftCorrectResultaat() 
{
    var werknemer = new Werknemer(uurloon: 20);
    decimal loon = werknemer.BerekenLoon(40);
    Assert.Equal(800m, loon);
}
```
