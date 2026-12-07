---
type: begrip
slug: "partition-key"
titel: "Partition Key (Partitiesleutel)"
beginletter: "P"
vak: "CLOUD"
semester: "SEM3"
gerelateerde_vakken: ["SQL", "UML/ERD"]
tags: ["nosql", "cosmos-db", "schaalbaarheid", "sharding"]
---

# Partition Key (Partitiesleutel)

*Een vaste eigenschap binnen een NoSQL-document die bepaalt op welke logische en fysieke serverpartitie de data wordt opgeslagen en gegroepeerd. Een doordachte partitiesleutel voorkomt hot spots en garandeert snelle, goedkope queries.*

### Over de vakken heen
In **SQL** indexeer je kolommen en gebruik je foreign keys voor relaties. In **Cosmos DB** moet elke query idealiter de `PartitionKey` bevatten om te vermijden dat alle fysieke partities doorzocht moeten worden (cross-partition queries).

### Codevoorbeeld
```csharp
// Ophalen van een specifiek item met document-ID en Partitiesleutel
ItemResponse<OrderDocument> response = await container.ReadItemAsync<OrderDocument>(
    id: "order-456",
    partitionKey: new PartitionKey("BE") // "BE" is de partitiewaarde voor CountryCode
);
```
