---
type: begrip
slug: "bson"
titel: "BSON (Binary JSON)"
beginletter: "B"
vak: "PRG2"
semester: "SEM3"
gerelateerde_vakken: ["SQL", "HTML/JS/TS"]
tags: ["mongodb", "nosql", "data-formats"]
---

# BSON (Binary JSON)

*Het binaire opslag- en uitwisselingsformaat dat MongoDB gebruikt om documenten op te slaan. Het breidt standaard JSON uit met extra datatypes, zoals datum/tijd-waarden en unieke binaire identifiers (`ObjectId`).*

### Over de vakken heen
Waar relationele databases (**SQL**) tabellen met strikte datatypes gebruiken en webbrowsers (**JS/TS**) met tekstuele JSON werken, gebruikt **MongoDB** BSON voor compactere binaire opslag en snellere indexering.

### Codevoorbeeld
```csharp
public class Product
{
    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]
    public string Id { get; set; } = string.Empty;

    [BsonElement("product_name")]
    public string Name { get; set; } = string.Empty;
}
```
