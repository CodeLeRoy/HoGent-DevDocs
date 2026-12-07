---
type: begrip
slug: "add-scoped"
titel: "AddScoped"
beginletter: "A"
vak: "PRG2"
semester: "SEM3"
gerelateerde_vakken: ["PRG1", "SO2"]
tags: ["dependency-injection", "architectuur", "lifecycle"]
---

# AddScoped

*Een registratiemethode voor Dependency Injection waarbij een nieuw exemplaar van een service wordt aangemaakt per inkomend HTTP-request. Gedurende de afhandeling van datzelfde request delen alle afhankelijke componenten ditzelfde object.*

### Over de vakken heen
In **C#** maak je objecten handmatig aan met `new`. Bij software-ontwerp (**SO2**) en **PRG2** delegeer je dit aan de Inversion of Control (IoC) container van ASP.NET Core via `Program.cs`.

### Codevoorbeeld
```csharp
// Program.cs
builder.Services.AddScoped<ICustomerRepository, CustomerRepository>();
builder.Services.AddScoped<ICustomerService, CustomerService>();
```
