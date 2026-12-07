---
type: error
slug: "prg2-invalid-operation-di-unregistered"
foutcode: "System.InvalidOperationException: Unable to resolve service for type '...' while attempting to activate '...'"
titel: "Service niet geregistreerd in Dependency Injection container"
vak: "PRG2"
semester: "SEM3"
gerelateerde_begrippen: ["dependency-injection", "add-scoped", "repository-pattern"]
tags: ["di", "program.cs", "asp.net-core", "runtime-exception"]
---

# System.InvalidOperationException: Unable to resolve service for type '...' while attempting to activate '...'

### Waarom gebeurt dit?
Deze fout treedt op bij het opstarten of aanroepen van een controller action wanneer een klasse via zijn constructor vraagt om een bepaalde interface of dependency (bijvoorbeeld `ICustomerRepository`), maar deze interface nergens geregistreerd staat in `builder.Services` in `Program.cs`. De ingebouwde IoC-container weet dan niet welke concrete klasse geïnstantieerd moet worden.

### Hoe los je het meteen op?
Controleer of de interface en diens implementatie geregistreerd staan in `Program.cs` met de juiste scope (`AddScoped`, `AddTransient` of `AddSingleton`).

```csharp
// ❌ FOUT: Controller vraagt om ICustomerRepository, maar Program.cs bevat geen registratie
// Program.cs
var builder = WebApplication.CreateBuilder(args);
builder.Services.AddControllers();

// ✅ GOED: Voeg de service expliciet toe aan de container
// Program.cs
var builder = WebApplication.CreateBuilder(args);
builder.Services.AddControllers();
builder.Services.AddScoped<ICustomerRepository, CustomerRepository>();
```
