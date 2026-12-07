---
type: begrip
slug: "microservices"
titel: "Microservices"
beginletter: "M"
vak: "CLOUD"
semester: "SEM3"
gerelateerde_vakken: ["Architectuur", "C#"]
tags: ["architectuur", "ontkoppeling", "schaalbaarheid", "rest"]
---

# Microservices

*Een software-architectuur waarbij een omvangrijke applicatie wordt opgedeeld in een verzameling kleine, onafhankelijk implementeerbare services die elk verantwoordelijk zijn voor één specifiek bedrijfsdomein. De services communiceren doorgaans via lichte netwerkprotocollen zoals HTTP/REST of messaging.*

### Over de vakken heen
Tegenover de klassieke monolithische architectuur uit eerdere C#-projecten (waar database, business logic en UI in één oplossing zitten), heeft bij microservices elke service zijn eigen codebasis, eigen deploymentcyclus en bij voorkeur een eigen private datastore.

### Codevoorbeeld
```csharp
// Microservice communicatie via HTTP REST call naar label service
var labelResponse = await _httpClient.PostAsJsonAsync(
    "https://shipit-label-service/api/labels", 
    new LabelRequestContract(orderId, address)
);
```
