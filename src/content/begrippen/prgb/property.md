---
type: begrip
slug: "property"
titel: "Property"
beginletter: "P"
vak: "PRGB"
semester: "SEM1"
gerelateerde_vakken: ["PRGC#", "UML", "WBD", "SO1", "Programmeren Basis 1", "Programmeren Basis 2"]
tags: ["oop", "encapsulation", "csharp", "uml"]
---

# Property

Een **property** is een taalelement in C# dat een elegante syntaxis en gecontroleerde toegang biedt om de toestand of eigenschappen van een object uit te lezen (`get`) of in te stellen (`set`). Naar de buitenwereld toe gedraagt een property zich alsof het een gewoon publiek dataveld is, maar achter de schermen schermt het de interne datavelden af. Met auto-implemented properties (`public string Naam { get; set; }`) genereert de compiler automatisch het achterliggende private veld.

### Over de vakken heen
* **C# (PRGB):** Maakt omslachtige Java-achtige getter- en setter-methods (zoals `GetNaam()` en `SetNaam()`) overbodig, ondersteunt `init` en `private set` voor read-only databescherming en vormt de standaard voor data-binding in .NET-frameworks.
* **UML/ERD (SO1):** Wordt in een verfijnd UML-klassendiagram aangeduid in het middelste compartiment met een zichtbaarheidssymbool (`+` voor public) en het stereotype `«Property»` (`<<Property>>`) of met de notatie `+<+>Naam : type`.
* **HTML/JS/TS (WEB1):** TypeScript en modern JavaScript ondersteunen expliciete `get` en `set` keywords voor accessor properties binnen klassen.
* **SQL (DB):** Komt overeen met een kolom in een databasetabel waarvan waarden via `SELECT` (get) en `UPDATE` (set) worden aangesproken.

### Codevoorbeeld
```csharp
class Student
{
    // Auto-implemented property conform klassendiagram
    public string Naam { get; set; }

    // Property met restrictie op schrijven
    public int Score { get; private set; }

    public void KenScoreToe(int score)
    {
        if (score >= 0 && score <= 20)
        {
            this.Score = score;
        }
    }
}
```
