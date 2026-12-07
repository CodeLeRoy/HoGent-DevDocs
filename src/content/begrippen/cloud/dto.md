---
type: begrip
slug: "dto"
titel: "DTO (Data Transfer Object) / Contract"
beginletter: "D"
vak: "CLOUD"
semester: "SEM3"
gerelateerde_vakken: ["C#", "UML/ERD"]
tags: ["api", "architectuur", "contracten", "mapping"]
---

# DTO (Data Transfer Object) / Contract

*Een eenvoudig object dat uitsluitend data bevat en geen bedrijfslogica, ontworpen om gegevens veilig en efficiënt over het netwerk tussen services of tussen client en server te transporteren. Het schermt het interne databasemodel af van de buitenwereld.*

### Over de vakken heen
In **C#** en **UML/ERD** ontwerp je entiteiten (domain models) gekoppeld aan tabellen. In **Cloud** vertaal je (map je) deze entiteiten naar `RequestContracts` en `ResponseContracts` voor stabiele API-interfaces.

### Codevoorbeeld
```csharp
// Response contract specifiek bedoeld voor API-consumenten
public record PriceQuoteResponseContract(
    Guid Id,
    decimal TotalAmount,
    string Currency,
    DateTime CreatedAt
);
```
