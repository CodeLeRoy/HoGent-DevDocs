---
type: begrip
slug: "cosmos-db"
titel: "Azure Cosmos DB"
beginletter: "C"
vak: "CLOUD"
semester: "SEM3"
gerelateerde_vakken: ["SQL", "C#", "UML/ERD"]
tags: ["nosql", "database", "azure", "document-store"]
---

# Azure Cosmos DB

*Een wereldwijd gedistribueerde, multi-model NoSQL-databaseservice van Microsoft Azure die zeer lage latency en automatische schaalbaarheid biedt. Gegevens worden doorgaans opgeslagen als schemaloze JSON-documenten binnen containers.*

### Over de vakken heen
In tegenstelling tot relationele tabellen met foreign keys in **SQL**, bewaar je in Cosmos DB gerelateerde gegevens vaak genest in één JSON-document en modelleer je toegangspatronen rond de partitiesleutel.

### Codevoorbeeld
```csharp
var cosmosClient = new CosmosClient(endpoint, key);
var container = cosmosClient.GetContainer("ShipItDb", "Orders");

var order = new { id = Guid.NewGuid().ToString(), orderNr = "ORD-001", customerId = "CUST-10" };
await container.CreateItemAsync(order, new PartitionKey(order.customerId));
```
