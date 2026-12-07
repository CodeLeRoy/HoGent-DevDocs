---
type: begrip
slug: "query-command"
titel: "Query versus Command"
beginletter: "Q"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis 2", "Databanken"]
tags: ["oop", "methoden", "boodschappen"]
---

# Query versus Command

Binnen objecttheorie vallen alle boodschappen naar objecten uiteen in twee categorieën: een **query** (vraag) vraagt informatie op zonder de interne toestand te wijzigen, terwijl een **command** (opdracht) de toestand van het object wijzigt zonder data terug te geven (void).

### Over de vakken heen
Dit principe legt de basis voor **Command Query Responsibility Segregation (CQRS)** in geavanceerde architectuur en sluit aan bij SQL, waar `SELECT` een pure query is en `INSERT/UPDATE/DELETE` commands zijn.

### Codevoorbeeld
```csharp
// Command: wijzigt de toestand (return type void)
public void Verkort(int dagen) { _duur -= dagen; }

// Query: stelt een vraag, wijzigt niets (geeft data terug)
public bool IsOud() => _leeftijd > 30;
```
