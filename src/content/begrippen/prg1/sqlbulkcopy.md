---
type: begrip
slug: "sqlbulkcopy"
titel: "SqlBulkCopy"
beginletter: "S"
vak: "PRG1"
semester: "SEM2"
gerelateerde_vakken: ["ADO.NET", "SQL Server"]
tags: ["ado-net", "database", "bulk-copy", "performance"]
---

# SqlBulkCopy

*`SqlBulkCopy` is een geoptimaliseerde klasse binnen `Microsoft.Data.SqlClient` waarmee grote hoeveelheden gegevens razendsnel in een SQL Server-tabel kunnen worden geladen. In plaats van individuele rijen één voor één weg te schrijven via opeenvolgende `INSERT`-statements, streamt `SqlBulkCopy` complete datasets (zoals een `DataTable`) in bulk naar de database. Dit vermindert netwerkverkeer en transactielast aanzienlijk.*

### Over de vakken heen
In **SQL Server** sluit dit aan bij het native bulk copy protocol. Bij data-migraties en **ETL-processen** (Extract, Transform, Load) is dit binnen .NET de standaardoplossing voor performante data-invoer.

### Codevoorbeeld
```csharp
using (SqlBulkCopy bulkCopy = new SqlBulkCopy(connectionString))
{
    bulkCopy.DestinationTableName = "StudentenCursussen";
    // Schrijft een volledige in-memory tabel direct weg naar de server
    bulkCopy.WriteToServer(dataTableMetDuizendenRecords);
}
```
