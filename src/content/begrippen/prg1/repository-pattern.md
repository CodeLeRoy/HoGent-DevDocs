---
type: begrip
slug: "repository-pattern"
titel: "Repository Pattern"
beginletter: "R"
vak: "PRG1"
semester: "SEM2"
gerelateerde_vakken: ["Software Architectuur", "SQL Server", "C#", "SO2", "SQL", "Architectuur", "PRG2", "UML/ERD"]
tags: ["architectuur", "repository", "crud", "data-access", "opslag", "patterns", "sqlite", "design-patterns", "lagen"]
---

# Repository Pattern

*Het Repository Pattern fungeert als een abstractielaag die de datatoegangslaag (zoals een SQL Server, PostgreSQL, SQLite-database, MongoDB of API) isoleert van de zakelijke domein- en businesslogica. De repository treedt op als een denkbeeldige in-memory collectie van domeinobjecten, beheert de CRUD-bewerkingen (zoals `GetAllAsync`, `GetByIdAsync`, `AddAsync`, `SaveAsync`) en verbergt onderliggende queries achter een strakke interface. Dit centraliseert datatoegang en vereenvoudigt het mocken van gegevens tijdens unit tests.*

### Over de vakken heen
* **SQL & ORM's (PRG1 / SO2 / PRG2):** Vertaalt functionele acties naar geparametriseerde SQL-queries (ADO.NET / Dapper) of asynchrone ORM- en NoSQL-operaties (SQLite / Entity Framework Core / MongoDB), zodat het ViewModel, de DomeinController of de API-servicelaag niet hoeft te weten uit welke databron de data afkomstig is.
* **GRASP & UML (SO1 / SO2):** Een repository is een klassiek voorbeeld van een **Pure Fabrication** die zorgt voor **Low Coupling** en **High Cohesion**; in klassendiagrammen praat de service/controller uitsluitend tegen een interface-contract (`ICustomerRepository`).
* **Unit Testing (PRG1):** Vervang een echte SQL-repository door een in-memory testklasse of mock om de businesslaag te testen zonder actieve databaseverbinding.

### Codevoorbeeld
```csharp
// Synchrone repository-interface (PRG1)
public interface IStudentRepository
{
    Student GetById(int id);
    void Add(Student student);
    void Delete(int id);
    IEnumerable<Student> GetAll();
}

// Asynchrone repository-interface voor .NET MAUI / SQLite (SO2)
public interface IKasteelRepository
{
    Task<List<Kasteel>> GeefAlleKastelenAsync();
    Task VoegKasteelToeAsync(Kasteel kasteel);
}

// Asynchrone repository-interface voor ASP.NET Core Web API (PRG2)
public interface ICustomerRepository
{
    Task<Customer?> GetByIdAsync(int id);
    Task AddAsync(Customer customer);
}
```
