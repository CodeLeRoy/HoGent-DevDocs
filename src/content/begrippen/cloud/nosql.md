---
type: begrip
slug: "nosql"
titel: "NoSQL"
beginletter: "N"
vak: "CLOUD"
semester: "SEM3"
gerelateerde_vakken: ["SQL", "UML/ERD"]
tags: ["database", "cosmos-db", "document-store", "schaalbaarheid"]
---

# NoSQL

*Een categorie databanksystemen die gegevens niet in vaste relationele tabellen met rijen en kolommen opslaat, maar gebruikmaakt van flexibele datamodellen zoals documenten (JSON), key-value paren of grafen. Dit biedt hoge horizontale schaalbaarheid en schemavrijheid.*

### Over de vakken heen
In **SQL** dwing je consistentie en normalisatie af via `PRIMARY KEY`, `FOREIGN KEY` en `JOIN`-operaties. In **NoSQL** (zoals Cosmos DB) denormaliseer je data bewust om performante read-operaties zonder joins mogelijk te maken.

### Codevoorbeeld
```json
{
  "id": "item-994",
  "quoteNumber": "QUO-2026-01",
  "country": "BE",
  "items": [
    { "description": "Standard Parcel", "price": 8.50 },
    { "description": "Insurance", "price": 2.00 }
  ]
}
```
