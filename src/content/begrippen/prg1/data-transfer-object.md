---
type: begrip
slug: "data-transfer-object"
titel: "Data Transfer Object (DTO)"
beginletter: "D"
vak: "PRG1"
semester: "SEM2"
gerelateerde_vakken: ["Web Services (REST)", "Software Architectuur"]
tags: ["dto", "architectuur", "data-transfer"]
---

# Data Transfer Object (DTO)

*Een Data Transfer Object (DTO of TO) is een eenvoudige C#-klasse zonder enige vorm van businesslogica die uitsluitend dient om gestructureerde gegevens te transporteren tussen applicatielagen of netwerkservices. Een DTO bevat enkel eigenschappen en voorkomt dat interne domeinmodellen of databasestructuren rechtstreeks worden blootgesteld aan de buitenwereld. Dit verhoogt de veiligheid en verlaagt de koppeling tussen lagen.*

### Over de vakken heen
Bij **REST API's** en **JSON**-communicatie fungeren DTO's als payloads voor requests en responses. In **SQL/ERD** weerspiegelen DTO's vaak rechtstreeks de platte kolommen van een databasetabel, inclusief foreign-key sleutels.

### Codevoorbeeld
```csharp
public class UserDTO
{
    public int Id { get; set; }
    public string Name { get; set; }
    public string Email { get; set; }
    // Bevat géén methoden, validaties of gevoelige gegevens zoals wachtwoorden
}
```
