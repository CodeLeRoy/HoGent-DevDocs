---
type: begrip
slug: "constructor"
titel: "Constructor"
beginletter: "C"
vak: "PRGB"
semester: "SEM1"
gerelateerde_vakken: ["PRGC#", "WBD", "UML", "SO1", "Programmeren Basis 1", "Programmeren Basis 2"]
tags: ["oop", "klassen", "initialisatie", "uml"]
---

# Constructor

Een **constructor** is een speciale method binnen een klasse die automatisch wordt uitgevoerd bij het instantiëren van een nieuw object met de operator `new`. Het primaire doel van een constructor is om het nieuwe object meteen in een geldige en zinvolle begintoestand te brengen. Wanneer er geen expliciete constructor wordt geschreven, voorziet de compiler automatisch een parameterloze default constructor. Binnen **SO1** maakt men expliciet onderscheid tussen constructors met parameters (all-args/parameterized) en default constructors (zonder parameters).

### Over de vakken heen
* **C# (PRGB):** Heeft exact dezelfde naam als de klasse, heeft geen teruggeeftype (zelfs geen `void`) en kan overloaded worden of via `: this(...)` andere constructoren aanroepen.
* **UML/ERD (SO1):** In UML-klassendiagrammen wordt een constructor weergegeven in het onderste method-compartiment met een `+` (public), doorgaans voorafgegaan door het stereotype `«create»` of met de exacte naam van de klasse.
* **HTML/JS/TS (WEB1):** In TypeScript en modern JavaScript gebruikt men het expliciete keyword `constructor(...)` binnen een `class`.
* **SQL (DB):** Databases kennen geen klassenconstructoren, maar initialiseren entiteiten via `DEFAULT`-constraints of triggers bij een `INSERT`.

### Codevoorbeeld
```csharp
class Factuur
{
    private DateTime _vervaldatum;

    // Parameterloze default constructor
    public Factuur()
    {
        _vervaldatum = DateTime.Today.AddMonths(3);
    }

    public DateTime GetVervaldatum()
    {
        return _vervaldatum;
    }
}

public class Boek 
{
    private string _titel;
    // Constructor met parameters (SO1)
    public Boek(string titel) 
    {
        _titel = titel;
    }
}
```
