---
type: begrip
slug: "dependency-injection"
titel: "Dependency Injection (DI)"
beginletter: "D"
vak: "PRG1"
semester: "SEM2"
gerelateerde_vakken: ["Software Architectuur", "Unit Testing", "C#", "SO2", "Architectuur", "PRG2"]
tags: ["ontwerpprincipes", "dependency-injection", "losse-koppeling", "maui", "ioc", "design-patterns", "solid"]
---

# Dependency Injection (DI)

*Dependency Injection is een ontwerppatroon en -techniek waarbij een object zijn benodigde afhankelijkheden (zoals services of repositories) niet zelf intern aanmaakt met `new`, maar van buitenaf aangeleverd krijgt (meestal via de constructor). Hierdoor hangt de consumerende klasse enkel af van een abstracte interface en niet van een concrete implementatie. Dit zorgt voor lage/losse koppeling en maakt onderdelen eenvoudig vervangbaar en geautomatiseerd testbaar met mock-objecten.*

### Over de vakken heen
* **Unit Testing & Gelaagde Architectuur (PRG1):** Je injecteert een in-memory testrepository in de business-service in plaats van een klasse die een echte SQL-connectie opent.
* **.NET MAUI & ASP.NET Core Web API (SO2 / PRG2):** Bouwt voort op het Dependency Inversion Principe (DIP) uit SOLID. DI is standaard ingebouwd via de `IServiceCollection` IoC-container (zoals in `MauiProgram.cs` of `Program.cs` met `AddSingleton`, `AddScoped` en `AddTransient`) en levert services direct aan in API-controllers (`ControllerBase`) en ViewModels.
* **UML (SO1 / SO2):** Leidt tot afhankelijkheden naar interfaces (`<<interface>>`) in plaats van concrete klassen.

### Codevoorbeeld
```csharp
// Constructor Injection in Business Logic (PRG1)
public class CityManager
{
    private readonly ICityRepository _repo;

    public CityManager(ICityRepository repo)
    {
        _repo = repo ?? throw new ArgumentNullException(nameof(repo));
    }
}

// Registratie in MauiProgram.cs en injectie in ViewModel (SO2)
builder.Services.AddSingleton<IKasteelRepository, SqliteKasteelRepository>();
builder.Services.AddTransient<KasteelViewModel>();

// Constructor Injection in ASP.NET Core API Controller (PRG2)
public class CustomersController : ControllerBase
{
    private readonly ICustomerService _service;

    public CustomersController(ICustomerService service)
    {
        _service = service;
    }
}
```
