---
type: begrip
slug: "losse-koppeling"
titel: "Losse Koppeling (Loose Coupling)"
beginletter: "L"
vak: "PRG1"
semester: "SEM2"
gerelateerde_vakken: ["Software Architectuur", "Unit Testing"]
tags: ["ontwerpprincipes", "losse-koppeling", "interfaces"]
---

# Losse Koppeling (Loose Coupling)

*Losse koppeling verwijst naar een toestand in een softwaresysteem waarin verschillende modules en klassen minimaal van elkaar afhankelijk zijn en weinig tot niets weten over elkaars interne werking. Wijzigingen in de implementatie van de ene klasse hebben hierdoor geen nadelige invloed op andere onderdelen. Dit wordt doorgaans bereikt door afhankelijkheden te definiëren via interfaces en deze aan te leveren via dependency injection.*

### Over de vakken heen
In **Unit Testing** maakt losse koppeling het mogelijk om de echte database- of netwerklaag te vervangen door snelle, geïsoleerde test-doubles of fakes.

### Codevoorbeeld
```csharp
// Losse koppeling: De manager kent enkel de interface, geen SQL-details
public class StudentManager
{
    private readonly IStudentRepository _repo;
    public StudentManager(IStudentRepository repo) => _repo = repo;
}
```
