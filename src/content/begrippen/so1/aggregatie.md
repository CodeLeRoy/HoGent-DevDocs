---
type: begrip
slug: "aggregatie"
titel: "Aggregatie"
beginletter: "A"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis 2", "Softwareontwerp 2", "SO2", "UML/ERD", "C#", "SQL"]
tags: ["uml", "klassendiagram", "relaties", "oop"]
---

# Aggregatie

Aggregatie is een specifieke vorm van associatie die een 'heeft-een' (*has-a*) relatie tussen klassen voorstelt waarbij het kind-object (onderdeel) onafhankelijk van het ouder-object (geheel) kan blijven voortbestaan. De levenscycli van beide objecten zijn niet gekoppeld: het kind kan toebehoren aan meerdere contexten of blijven leven wanneer de container verdwijnt. In een UML-klassendiagram wordt aggregatie voorgesteld door een open, witte ruit (`◇`) aan de eigenaarskant (het geheel).

### Over de vakken heen
* **C# (PRGB / PRG1 / SO2):** Betekent dat een object een referentie of lijst bijhoudt naar andere objecten die buiten de klasse zijn aangemaakt en via een constructor of property worden gekoppeld, in plaats van hun levensduur exclusief te beheren.
* **UML (SO1 / SO2):** Getekend met een open ruit (`◇`) aan de eigenaarskant.
* **SQL (DB):** Vertaalt zich vaak naar een foreign key die `NULL` mag zijn (of zonder cascade delete), in tegenstelling tot compositie.

### Codevoorbeeld
```csharp
// Departement ◇—— Docent: docenten blijven bestaan zonder het departement (SO1)
public class Departement 
{
    private List<Docent> _docenten;
    public Departement(List<Docent> docenten) 
    {
        _docenten = docenten;
    }
}

// Kasteel ◇—— Bewoner: bewoners kunnen verhuizen; kasteel vernietigen wist de bewoners niet per se (SO2)
public class Kasteel
{
    public List<Bewoner> Bewoners { get; set; } = new();
}
```
