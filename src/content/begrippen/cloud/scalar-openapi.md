---
type: begrip
slug: "scalar-openapi"
titel: "Scalar & OpenAPI"
beginletter: "S"
vak: "CLOUD"
semester: "SEM3"
gerelateerde_vakken: ["HTML/JS/TS", "C#"]
tags: ["api", "documentatie", "openapi", "scalar"]
---

# Scalar & OpenAPI

*Een moderne documentatie-interface en interactieve API-client die op basis van een OpenAPI-specificatie (JSON/YAML) een overzichtelijke webpagina genereert. Hiermee kunnen ontwikkelaars API-endpoints direct in de browser inspecteren en uittesten.*

### Over de vakken heen
Dient als de levende interfaceovereenkomst tussen de back-end (**C# Web API**) en de front-end (**TypeScript/React/Angular**), waardoor front-enders precies weten welke data-contracten en endpoints beschikbaar zijn.

### Codevoorbeeld
```csharp
// Program.cs configuratie in ASP.NET Core (.NET 8/9)
builder.Services.AddOpenApi();

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    app.MapScalarApiReference(); // Beschikbaar via https://localhost:7146/scalar/v1
}
```
