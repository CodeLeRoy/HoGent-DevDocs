---
type: begrip
slug: "imongo-collection"
titel: "IMongoCollection<T>"
beginletter: "I"
vak: "PRG2"
semester: "SEM3"
gerelateerde_vakken: ["PRG1", "DB"]
tags: ["mongodb", "nosql", "collections"]
---

# `IMongoCollection<T>`

*De generieke interface binnen de officiële MongoDB .NET Driver die toegang biedt tot een specifieke collectie van BSON-documenten. Hiermee voer je sterke getypeerde asynchrone CRUD-queries uit op een MongoDB databank.*

### Over de vakken heen
Waar je in relationele databases (**SQL**) tabellen bevraagt via een `` `DbSet<T>` `` (EF Core) of SQL-strings, beheer je in **NoSQL** documentverzamelingen via `` `IMongoCollection<T>` ``.

### Codevoorbeeld
```csharp
var client = new MongoClient("mongodb://localhost:27017");
var database = client.GetDatabase("StorefrontDb");
IMongoCollection<Customer> collection = database.GetCollection<Customer>("customers");

var results = await collection.Find(c => c.LastName == "De Witte").ToListAsync();
```
