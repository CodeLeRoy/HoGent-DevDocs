---
type: begrip
slug: "functionele-requirements"
titel: "Functionele Requirements"
beginletter: "F"
vak: "PRG1"
semester: "SEM2"
gerelateerde_vakken: ["Requirements & Analyse", "Agile / Scrum", "SO1"]
tags: ["requirements", "analyse", "specificaties"]
---

# Functionele Requirements

*Functionele requirements definiëren de concrete acties, processen en gedragingen die een softwaresysteem moet kunnen uitvoeren voor zijn gebruikers. Ze specificeren de specifieke features, invoergegevens, berekeningen en uitvoerstromen die aanwezig moeten zijn. Ze geven een direct antwoord op de vraag: "Wat moet het systeem doen?".*

### Over de vakken heen
In **Agile/Scrum** en **SO1** worden functionele vereisten vastgelegd in de vorm van **User Stories** met concrete acceptatiecriteria. In **Unit Testing (PRG1)** dienen ze als uitgangspunt voor het opstellen van testcases.

### Codevoorbeeld
```csharp
// Requirement: "Een product mag niet tweemaal worden toegevoegd; bij duplicaat verhoogt het aantal."
public void VoegProductToe(Product product, int aantal)
{
    if (_producten.ContainsKey(product))
        _producten[product] += aantal;
    else
        _producten.Add(product, aantal);
}
```
