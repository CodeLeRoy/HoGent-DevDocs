---
type: begrip
slug: "declaratief-programmeren"
titel: "Declaratief programmeren"
beginletter: "D"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Databanken", "Web 1"]
tags: ["paradigma", "sql"]
---

# Declaratief programmeren

Declaratief programmeren is een programmeerparadigma waarbij je beschrijft **wat** het gewenste resultaat moet zijn, zonder stap voor stap uit te schrijven **hoe** de computer dit moet berekenen. Het onderliggende systeem of de database-engine bepaalt zelf het meest efficiënte uitvoeringsplan.

### Over de vakken heen
De meest uitgesproken voorbeelden in de opleiding zijn **SQL** (waarin je met `SELECT ... WHERE` queries specificeert) en **HTML/CSS** (waarin je de opmaak declareert zonder render-lussen te coderen).

### Codevoorbeeld
```sql
-- Cursusvoorbeeld: Declaratief beschrijven WAT we willen
SELECT Naam, Stad 
FROM Klanten 
WHERE Land = 'België' 
ORDER BY Stad;
```
