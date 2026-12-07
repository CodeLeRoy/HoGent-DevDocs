---
type: error
slug: "prg2-mongodb-unsupported-id-type-crash"
foutcode: "MongoDB.Bson.BsonSerializationException: An error occurred while deserializing the Id property: Cannot deserialize a 'String' from BsonType 'ObjectId'"
titel: "Type mismatch bij MongoDB ObjectId en C# string ID"
vak: "PRG2"
semester: "SEM3"
gerelateerde_begrippen: ["bson", "imongo-collection"]
tags: ["mongodb", "nosql", "serialization", "bson"]
---

# MongoDB.Bson.BsonSerializationException: Cannot deserialize a 'String' from BsonType 'ObjectId'

### Waarom gebeurt dit?
MongoDB genereert standaard een 12-byte hexadecimaal `ObjectId` voor het `_id`-veld in BSON. Als in de C#-klasse de `Id`-property van het type `string` is zonder specifieke conversie-attributen, probeert de MongoDB driver het binaire `ObjectId` rechtstreeks als string te parsen, wat mislukt.

### Hoe los je het meteen op?
Decoreer de identifier-property in C# met `[BsonId]` en `[BsonRepresentation(BsonType.ObjectId)]`.

```csharp
// ❌ FOUT: Ontbrekende representatie-instructie voor ObjectId
public class Customer
{
    public string Id { get; set; } = string.Empty;
}

// ✅ GOED: Attributen instrueren de driver om ObjectId naar string om te zetten
public class Customer
{
    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]
    public string Id { get; set; } = string.Empty;
}
```
