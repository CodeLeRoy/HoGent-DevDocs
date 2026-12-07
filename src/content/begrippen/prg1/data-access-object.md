---
type: begrip
slug: "data-access-object"
titel: "Data Access Object (DAO)"
beginletter: "D"
vak: "PRG1"
semester: "SEM2"
gerelateerde_vakken: ["SQL Server", "Software Architectuur"]
tags: ["architectuur", "dao", "data-access", "crud"]
---

# Data Access Object (DAO)

*Een Data Access Object (DAO) is een structureel ontwerppatroon waarbij een klasse een directe, gerichte interface biedt naar één specifieke databasetabel voor het uitvoeren van CRUD-bewerkingen. Een DAO gebruikt vaak Transfer Objects (TO's) om gegevens op te halen en weg te schrijven. Het schermt de onderliggende SQL-queries en tabelstructuren af van de rest van de applicatie.*

### Over de vakken heen
Waar een DAO in **SQL/C#** meestal 1-op-1 mapt op één specifieke tabel (zoals `CityDAO` voor tabel `city`), aggregeert een **Repository** data over meerdere gerelateerde tabellen heen om volwaardige domeinobjecten te construeren.

### Codevoorbeeld
```csharp
public class CityDAO
{
    private string connectionString;
    public CityDAO(string connectionString) => this.connectionString = connectionString;

    public CityTO GetById(int id)
    {
        // Rechtstreekse CRUD-query op de tabel city
        string sql = "SELECT id, name FROM city WHERE id = @id";
        // ... uitvoeren en mappen naar CityTO
        return new CityTO(id, "Gent");
    }
}
```
