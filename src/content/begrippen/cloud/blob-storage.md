---
type: begrip
slug: "blob-storage"
titel: "Azure Blob Storage"
beginletter: "B"
vak: "CLOUD"
semester: "SEM3"
gerelateerde_vakken: ["DB", "PRG1"]
tags: ["storage", "azure", "object-storage", "files"]
---

# Azure Blob Storage

*Een schaalbare cloudopslagsituatie van Microsoft Azure voor ongestructureerde data zoals PDF-documenten, afbeeldingen, video's en back-upbestanden. Gegevens worden opgeslagen in containers en zijn benaderbaar via unieke HTTP(S)-URL's.*

### Over de vakken heen
In **SQL** sla je gestructureerde rijen en tabellen op. Grote binaire bestanden (zoals gegenereerde verzendlabels) horen niet thuis in een relationele database, maar in Blob Storage, waarbij alleen de resulterende URL in SQL of Cosmos DB wordt bewaard.

### Codevoorbeeld
```csharp
var blobServiceClient = new BlobServiceClient(connectionString);
var containerClient = blobServiceClient.GetBlobContainerClient("shipping-labels");
var blobClient = containerClient.GetBlobClient("label-101.pdf");

using var fileStream = File.OpenRead("temp/label.pdf");
await blobClient.UploadAsync(fileStream, overwrite: true);
```
