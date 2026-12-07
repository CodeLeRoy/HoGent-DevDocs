---
type: begrip
slug: "dto-data-transfer-object"
titel: "DTO (Data Transfer Object)"
beginletter: "D"
vak: "PRG2"
semester: "SEM3"
gerelateerde_vakken: ["C#", "HTML/JS/TS", "PRG1"]
tags: ["architectuur", "rest", "beveiliging"]
---

# DTO (Data Transfer Object)

*Een eenvoudig object zonder methodes of businesslogica dat uitsluitend dient om gegevens tussen de client en de API over te dragen. Het voorkomt over-posting en schermt interne databasemodellen af voor de buitenwereld.*

### Over de vakken heen
In **HTML/JS** verstuur je een JSON-payload met specifieke formuliervelden. In **PRG2** vang je deze payload op in een specifiek DTO (`CreateCustomerDto`, vaak gedeclareerd als C# `record`) in plaats van direct in je database-entiteit.

### Codevoorbeeld
```csharp
public record CustomerDto(int Id, string FullName, string Email);

public record CreateCustomerDto(
    [Required] string FirstName, 
    [Required] string LastName, 
    [EmailAddress] string Email
);
```
