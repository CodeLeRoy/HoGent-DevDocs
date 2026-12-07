---
type: begrip
slug: "ado-net"
titel: "ADO.NET"
beginletter: "A"
vak: "PRG1"
semester: "SEM2"
gerelateerde_vakken: ["SQL Server", "C#"]
tags: ["ado-net", "database", "sqlclient", "data-access"]
---

# ADO.NET

*ADO.NET is de onderliggende datatoegangstechnologie binnen het .NET-platform waarmee applicaties rechtstreeks communiceren met relationele databases zoals SQL Server. Het biedt low-level controle over databaseverbindingen, transacties en data-extractie via verbonden componenten. Het vormt de basis waarop ook hogere abstractielagen (zoals ORM's) steunen.*

### Over de vakken heen
In **SQL** definieer je de relationele tabellen, stored procedures en constraints; via ADO.NET spreek je deze vanuit C# aan. Binnen de **gelaagde architectuur** wordt ADO.NET strikt ingekapseld in de Data Access Layer (Repository/DAO), zodat de Business Logic Layer volledig databank-onafhankelijk blijft.

### Codevoorbeeld
```csharp
using (SqlConnection conn = new SqlConnection(connectionString))
using (SqlCommand cmd = conn.CreateCommand())
{
    cmd.CommandText = "SELECT COUNT(*) FROM student";
    conn.Open();
    int aantalStudenten = (int)cmd.ExecuteScalar();
}
```
