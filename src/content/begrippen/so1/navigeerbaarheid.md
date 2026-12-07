---
type: begrip
slug: "navigeerbaarheid"
titel: "Navigeerbaarheid (Navigability)"
beginletter: "N"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis 2"]
tags: ["uml", "klassendiagram", "koppeling"]
---

# Navigeerbaarheid

Navigeerbaarheid geeft in een UML-klassendiagram aan in welke richting objecten met elkaar kunnen communiceren en elkaar kunnen aanspreken. Een pijl geeft aan dat navigatie mogelijk is; een kruis (`✕`) sluit navigatie expliciet uit. Een rolnaam wordt enkel geplaatst aan het uiteinde waar daadwerkelijk een navigeerbare pijl staat.

### Over de vakken heen
In **C#** betekent een pijl van `Auto` naar `Merk` dat `Auto` een eigenschap `Merk` bezit. Bidirectionele navigeerbaarheid (beide kanten kennen elkaar) wordt afgeraden als het niet strikt nodig is, omdat het leidt tot tight coupling en schending van het Single Responsibility Principle.

### Codevoorbeeld
```csharp
// Unidirectioneel: Auto kent Merk, Merk kent Auto NIET
public class Auto 
{
    public Merk Merk { get; set; } // Navigeerbaar met rolnaam 'merk'
}
```
