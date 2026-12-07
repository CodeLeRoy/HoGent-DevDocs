---
type: begrip
slug: "verificatie"
titel: "Verificatie (Verification)"
beginletter: "V"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis 2", "Projectwerk 1"]
tags: ["kwaliteitsfactoren", "testen"]
---

# Verificatie

Verificatie beantwoordt de vraag: *"Bouwen we het product op de juiste manier?"* (`Building the thing right`). Het toetst of de implementatie nauwgezet voldoet aan de vooraf opgestelde technische ontwerpen, requirements en documentatiespecificaties.

### Over de vakken heen
Verificatie gebeurt in het ontwikkelproces door middel van unittests, integratietests, static code analysis en code reviews op GitHub of GitLab.

### Codevoorbeeld
```csharp
// Verificatie: voldoet de code aan de specificatie "sorteer oplopend"?
int[] invoer = { 3, 1, 4, 1, 5 };
int[] verwacht = { 1, 1, 3, 4, 5 };
Assert.Equal(verwacht, Sorteer(invoer));
```
