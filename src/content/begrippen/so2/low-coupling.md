---
type: begrip
slug: "low-coupling"
titel: "Low Coupling (GRASP)"
beginletter: "L"
vak: "SO2"
semester: "SEM2"
gerelateerde_vakken: ["C#", "Architectuur", "Git", "PRG1"]
tags: ["GRASP", "Kwaliteit", "Clean Code"]
---

# Low Coupling (GRASP)

Een GRASP-evaluatieprincipe dat streeft naar zo min mogelijk onderlinge afhankelijkheden tussen klassen. Lage koppeling zorgt ervoor dat wijzigingen in één component geen domino-effect veroorzaken in andere delen van de software.

### Over de vakken heen
In software-architectuur (**PRG1 / SO2**) en teamontwikkeling via **Git** voorkomt lage koppeling merge-conflicten en maakt het parallel werken aan modules en geïsoleerd unit-testen mogelijk. Wordt bereikt door afhankelijkheden te baseren op interfaces in plaats van concrete klassen.

### Codevoorbeeld
```csharp
// Slecht (sterke koppeling):
// public class KasteelManager { private SqliteDatabase db = new SqliteDatabase(); }

// Goed (lage koppeling via interface):
public class KasteelManager
{
    private readonly IKasteelRepository _repo;
    public KasteelManager(IKasteelRepository repo) => _repo = repo;
}
```
