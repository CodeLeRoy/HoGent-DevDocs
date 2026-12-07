---
type: begrip
slug: "niet-functionele-requirements"
titel: "Niet-Functionele Requirements"
beginletter: "N"
vak: "PRG1"
semester: "SEM2"
gerelateerde_vakken: ["Requirements & Analyse", "Security & System Administration", "SO1"]
tags: ["requirements", "kwaliteitscriteria", "analyse"]
---

# Niet-Functionele Requirements

*Niet-functionele requirements beschrijven de operationele eigenschappen, kwaliteitsnormen en beperkingen waaronder een applicatie moet functioneren. Ze specificeren eigenschappen zoals performantie, reactietijd, schaalbaarheid, betrouwbaarheid, beveiliging en gebruiksgemak. Ze bepalen in belangrijke mate de technische architectuur en infrastructuurkeuzes.*

### Over de vakken heen
In **Databasebeheer** en **Security** bepalen niet-functionele vereisten bijvoorbeeld dat verbindingen versleuteld moeten zijn (`Encrypt=True`) of dat bulk-operaties binnen een maximaal tijdsbestek moeten voltooien.

### Codevoorbeeld
```csharp
// Inspelen op de non-functionele eis 'snelle verwerking van tienduizenden records':
using (SqlBulkCopy bulkCopy = new SqlBulkCopy(connectionString))
{
    bulkCopy.DestinationTableName = "cursus";
    bulkCopy.WriteToServer(groteDataTable);
}
```
