---
type: error
slug: "prg1-sqldatareader-dbnull"
foutcode: "System.InvalidCastException: Specified cast is not valid / Unable to cast object of type 'System.DBNull' to type 'System.String'"
titel: "DBNull casten naar een regulier C# datatype"
vak: "PRG1"
semester: "SEM2"
gerelateerde_begrippen: ["ado-net", "sqlcommand-and-sqldatareader"]
tags: ["ado-net", "sqldatareader", "dbnull", "casting"]
---

# System.InvalidCastException: Specified cast is not valid

### Waarom gebeurt dit?
In SQL Server worden ontbrekende waarden opgeslagen als `NULL`. Wanneer `SqlDataReader` een veld uitleest dat in de databank `NULL` is, retourneert .NET de singleton `System.DBNull.Value` en **niet** een C# `null`. Als je dit veld direct probeert te casten (bijvoorbeeld `(string)reader["lokaal"]` of `(int)reader["leeftijd"]`), gooit de CLR een `InvalidCastException` omdat `DBNull` niet compatibel is met string of een primitief datatype.

### Hoe los je het meteen op?
Controleer altijd of de kolom `NULL` bevat met behulp van `reader.IsDBNull(...)` vóórdat je de data uitleest en cast. Gebruik `reader.GetOrdinal("kolomnaam")` om foutloos de kolomindex op te halen.

```csharp
// ❌ FOUT: Rechtstreeks casten vanuit de reader
// Crasht met InvalidCastException zodra lokaal NULL is in de database!
string lokaal = (string)reader["lokaal"];

// ✅ GOED: Controleer eerst met IsDBNull via de kolom-index (GetOrdinal)
int ordinal = reader.GetOrdinal("lokaal");
string lokaal = null;
if (!reader.IsDBNull(ordinal))
{
    lokaal = reader.GetString(ordinal);
}
```
