---
type: begrip
slug: "sqlcommand-and-sqldatareader"
titel: "SqlCommand & SqlDataReader"
beginletter: "S"
vak: "PRG1"
semester: "SEM2"
gerelateerde_vakken: ["ADO.NET", "SQL Server"]
tags: ["ado-net", "sqlclient", "querying", "parameters"]
---

# SqlCommand & SqlDataReader

*Een `SqlCommand` representeert een SQL-instructie of stored procedure die wordt uitgevoerd op een geopende `SqlConnection`. Bij een `SELECT`-query resulteert `cmd.ExecuteReader()` in een `SqlDataReader`: een efficiënte, voorwaarts-lezende stream van records uit de databank. Door het toevoegen van parameters (`Parameters.AddWithValue`) worden queries typesafe uitgevoerd en beschermd tegen SQL-injectie.*

### Over de vakken heen
In **SQL** stel je query's op; met `SqlCommand` voer je ze vanuit C# uit. In tegenstelling tot ORM's vereist `SqlDataReader` dat je datatypen en kolom-indexen zelf handmatig mapt naar C#-objecten.

### Codevoorbeeld
```csharp
using (SqlConnection conn = new SqlConnection(connectionString))
using (SqlCommand cmd = conn.CreateCommand())
{
    cmd.CommandText = "SELECT id, naam FROM student WHERE id = @id";
    cmd.Parameters.AddWithValue("@id", studentId);
    conn.Open();

    using (SqlDataReader reader = cmd.ExecuteReader())
    {
        while (reader.Read())
        {
            int id = (int)reader["id"];
            string naam = reader.GetString(reader.GetOrdinal("naam"));
        }
    }
}
```
