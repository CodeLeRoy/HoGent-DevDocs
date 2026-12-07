---
type: begrip
slug: "associatie"
titel: "Associatie"
beginletter: "A"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis 2", "Databanken", "SO2", "UML/ERD", "C#"]
tags: ["uml", "klassendiagram", "relaties", "oop"]
---

# Associatie

Een associatie geeft een structurele relatie aan tussen twee klassen, waarmee wordt aangeduid dat instanties van die klassen met elkaar verbonden zijn, elkaar kennen of met elkaar communiceren. Associaties kunnen unidirectioneel of bidirectioneel zijn en worden tijdens de ontwerpfase gespecificeerd op basis van aanwezigheid, multipliciteit/kardinaliteit (bv. `1..1`, `0..*`, `1..*`), navigeerbaarheid en rolnaam.

### Over de vakken heen
* **UML/ERD (SO1 / SO2):** Weergegeven als een doorlopende lijn tussen twee klassen (eventueel met open pijlpunt voor navigeerbaarheid).
* **C# (PRGB / SO2):** Vertaalt een gerichte associatie zich naar een veld of property die verwijst naar een instantie of lijst van de doelklasse.
* **SQL (DB):** Correspondeert met een Foreign Key-relatie tussen twee tabellen.

### Codevoorbeeld
```csharp
public class Auto 
{
    // Associatie met navigeerbaarheid naar Merk met rolnaam 'merk' (SO1)
    public Merk Merk { get; set; } 
}

public class Kasteel
{
    // 1-op-1 gerichte associatie naar Coordinate (SO2)
    public Coordinate Positie { get; set; }
}
```
