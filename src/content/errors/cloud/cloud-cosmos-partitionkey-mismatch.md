---
type: error
slug: "cloud-cosmos-partitionkey-mismatch"
foutcode: "CosmosException: (400) PartitionKey extracted from document does not match input value"
titel: "Partitiesleutel komt niet overeen met documentwaarde"
vak: "CLOUD"
semester: "SEM3"
gerelateerde_begrippen: ["cosmos-db", "partition-key", "nosql"]
tags: ["cosmos-db", "exceptions", "azure", "storage"]
---

# CosmosException: (400) PartitionKey extracted from document does not match input value

### Waarom gebeurt dit?
In Azure Cosmos DB is een container gedefinieerd met een specifieke partitiesleutel (bijvoorbeeld `/country` of `/customerId`). Wanneer je een item toevoegt of leest via de .NET SDK en de meegegeven parameter `new PartitionKey(...)` verschilt van de waarde in het JSON-object zelf, weigert Cosmos DB de bewerking.

### Hoe los je het meteen op?
1. Controleer het partitiesleutelpad dat bij het aanmaken van de Cosmos container is ingesteld.
2. Zorg dat de C#-klasse dezelfde property bezit (let op hoofdlettergevoeligheid en `[JsonPropertyName]`).
3. Geef bij `CreateItemAsync` of `ReadItemAsync` exact de waarde mee die in het document staat.

```csharp
// ❌ FOUT: Partitiesleutel mismatch (document bevat "BE", SDK krijgt "NL")
var quote = new PriceQuoteDocument { Id = "101", Country = "BE", Amount = 12.50m };
await container.CreateItemAsync(quote, new PartitionKey("NL")); 
// Gooit CosmosException: 400 Bad Request

// ✅ GOED: Partitiewaarde komt exact overeen met de documentproperty
var quote = new PriceQuoteDocument { Id = "101", Country = "BE", Amount = 12.50m };
await container.CreateItemAsync(quote, new PartitionKey(quote.Country));
```
