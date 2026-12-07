---
type: error
slug: "prg1-sqlparameter-null-value"
foutcode: "Microsoft.Data.SqlClient.SqlException: The parameterized query expects the parameter, which was not supplied"
titel: "C# null toekennen aan een SQL-parameter in plaats van DBNull.Value"
vak: "PRG1"
semester: "SEM2"
gerelateerde_begrippen: ["ado-net", "sqlcommand-and-sqldatareader"]
tags: ["ado-net", "parameters", "dbnull", "sql-server"]
---

# Microsoft.Data.SqlClient.SqlException: Parameter was not supplied

### Waarom gebeurt dit?
Wanneer een C#-variabele of optionele property de waarde `null` heeft en je deze meegeeft aan `cmd.Parameters.AddWithValue("@param", waarde)`, interpreteert ADO.NET dit alsof de parameter helemaal niet werd doorgegeven aan het SQL-commando. SQL Server verwacht echter expliciet een waarde of de constante `DBNull.Value`.

### Hoe los je het meteen op?
Controleer of de waarde in C# gelijk is aan `null`. Indien `null`, ken je expliciet `DBNull.Value` toe aan de SQL-parameter; anders geef je de werkelijke waarde door.

```csharp
// ❌ FOUT: klas.Lokaal is null -> SQL Server beschouwt @lokaal als ontbrekend
cmd.Parameters.AddWithValue("@lokaal", klas.Lokaal);

// ✅ GOED: Wijs expliciet DBNull.Value toe bij een null-waarde
if (klas.Lokaal == null)
{
    cmd.Parameters.AddWithValue("@lokaal", DBNull.Value);
}
else
{
    cmd.Parameters.AddWithValue("@lokaal", klas.Lokaal);
}
```
