---
type: begrip
slug: "openapi-swagger"
titel: "OpenAPI / Swagger"
beginletter: "O"
vak: "PRG2"
semester: "SEM3"
gerelateerde_vakken: ["HTML/JS/TS"]
tags: ["documentatie", "rest", "tools"]
---

# OpenAPI / Swagger

*Een gestandaardiseerde formaatspecificatie (OpenAPI) en bijhorende tooling (Swagger) om REST APIs interactief te documenteren en te testen. Het genereert automatisch webpagina's waarop endpoints live kunnen worden uitgeprobeerd.*

### Over de vakken heen
Voor **front-end ontwikkelaars (JS/TS)** vormt de Swagger-interface het contract: zij zien exact welke endpoints er zijn, welke JSON-structuren verwacht worden en welke HTTP-statuscodes terugkomen.

### Codevoorbeeld
```csharp
// Program.cs
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI(); // Bereikbaar via /swagger
}
```
