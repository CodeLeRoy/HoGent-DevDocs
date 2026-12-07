---
type: begrip
slug: "functioneel-programmeren"
titel: "Functioneel programmeren (FP)"
beginletter: "F"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis 2", "Web 2"]
tags: ["paradigma", "fp"]
---

# Functioneel programmeren (FP)

Functioneel programmeren is een programmeerparadigma waarin berekeningen worden opgebouwd uit pure functies en het muteren van data of gedeelde toestand strikt wordt vermeden. Belangrijke kernwaarden zijn onveranderlijkheid (immutability) en het behandelen van functies als "first-class citizens".

### Over de vakken heen
In moderne **C#** (via LINQ zoals `.Where()`, `.Select()`) en in **JavaScript / TypeScript** pas je functionele principes dagelijks toe om collecties beknopt en zonder ongewenste neveneffecten (side-effects) te transformeren.

### Codevoorbeeld
```csharp
// Functionele stijl in C# via LINQ (geen mutatie van de originele lijst)
var kwadraten = getallen.Where(x => x > 0)
                        .Select(x => x * x)
                        .ToList();
```
