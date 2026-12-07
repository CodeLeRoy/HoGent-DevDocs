---
type: begrip
slug: "single-responsibility-principle"
titel: "Single Responsibility Principle (SRP)"
beginletter: "S"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis 2", "Softwareontwerp 2", "PRG1", "Ontwerpprincipes (SOLID)", "C#"]
tags: ["oop", "ontwerpprincipes", "solid", "srp", "clean-code"]
---

# Single Responsibility Principle (SRP)

Het Single Responsibility Principle (de 'S' uit **SOLID**) stelt dat een klasse of module slechts één welbepaalde verantwoordelijkheid mag dragen binnen het systeem, en dus maar één reden mag hebben om te veranderen. Wanneer een klasse uitsluitend focust op één taak, blijft de code overzichtelijk, sterk samenhangend (hoge cohesie) en eenvoudig te onderhouden. Als een klasse meerdere ongerelateerde taken op zich neemt, ontstaat een te sterke koppeling (tight coupling), groeit ze uit tot een monolithische structuur en wordt de code kwetsbaar voor onverwachte side-effects en lastig te testen.

### Over de vakken heen
* **Softwareontwerp (SO1):** In professionele applicatie-architectuur splitst SRP zogeheten "God-classes" op in aparte domeinmodellen, repositories voor database-toegang en services voor berekeningen.
* **C# & Gelaagde Architectuur (PRG1):** Zorgt ervoor dat één klasse niet tegelijkertijd data ophaalt uit de database, businessvalidaties uitvoert en een PDF-rapport of e-mail verstuurt; deze taken worden netjes verdeeld over gespecialiseerde componenten die afzonderlijk met xUnit getest kunnen worden.

### Codevoorbeeld
```csharp
// Schending SRP: Student doet studenten-dingen én database-dingen
// Oplossing conform SRP (SO1 & PRG1):
public class Student { public string Naam { get; set; } }
public class StudentRepository { public void SlaOp(Student s) { /* SQL logica */ } }

public class FactuurRepository
{
    public void Opslaan(Factuur f) { /* SQL logica */ }
}

public class FactuurEmailService
{
    public void Verstuur(Factuur f) { /* E-mail logica */ }
}
```
