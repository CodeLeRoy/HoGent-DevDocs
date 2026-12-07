---
type: begrip
slug: "testing-pyramid"
titel: "Testing Pyramid"
beginletter: "T"
vak: "CLOUD"
semester: "SEM3"
gerelateerde_vakken: ["Testing", "C#"]
tags: ["kwaliteit", "test-pyramid", "unit-tests", "integratietests"]
---

# Testing Pyramid

*Een conceptueel model dat de ideale verhouding tussen verschillende soorten softwaretests visualiseert: een brede basis van snelle, geïsoleerde unit tests, een middelste laag van integratietests, en een smalle top van end-to-end UI-tests. Dit waarborgt hoge testkwaliteit tegen beheersbare onderhoudskosten.*

### Over de vakken heen
In eerdere semesters focus je hoofdzakelijk op losse unit tests in **C#**. In **Cloud** leer je hoe de volledige piramide automatisch wordt geëvalueerd in een CI/CD-pijplijn vóór elke release.

### Codevoorbeeld
```csharp
// Niveau 1: Unit Test (geïsoleerd, snel)
// Niveau 2: Integratietest (WebApplicationFactory, API endpoints)
// Niveau 3: End-to-End Test (Volledig uitgerolde cloud-omgeving)
```
