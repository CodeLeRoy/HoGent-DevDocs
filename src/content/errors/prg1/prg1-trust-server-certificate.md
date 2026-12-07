---
type: error
slug: "prg1-trust-server-certificate"
foutcode: "Microsoft.Data.SqlClient.SqlException: A connection was successfully established with the server, but then an error occurred during the login process. (provider: SSL Provider, error: 0 - The certificate chain was issued by an authority that is not trusted.)"
titel: "SSL/TLS-certificaatfout bij verbinden met lokale SQL Server"
vak: "PRG1"
semester: "SEM2"
gerelateerde_begrippen: ["ado-net", "configurationbuilder"]
tags: ["sqlclient", "connectionstring", "ssl", "security"]
---

# Microsoft.Data.SqlClient.SqlException: The certificate chain was issued by an authority that is not trusted

### Waarom gebeurt dit?
In moderne versies van de driver `Microsoft.Data.SqlClient` staat encryptie van het netwerkverkeer standaard ingeschakeld (`Encrypt=True`). Wanneer je lokaal verbindt met een SQL Server (zoals `.\SQLEXPRESS` of `(localdb)\MSSQLLocalDB`), gebruikt deze een zelfondertekend SSL/TLS-certificaat. Omdat dit certificaat niet afkomstig is van een officieel vertrouwde certificeringsinstantie (CA), weigert de client de verbinding tijdens de handshake.

### Hoe los je het meteen op?
Voeg in de connectionstring expliciet de optie `TrustServerCertificate=True` (of `Trust Server Certificate=True`) toe, zodat de driver het lokale ontwikkelcertificaat accepteert.

```csharp
// ❌ FOUT: Zal falen op lokale SQL Express servers met zelfondertekende certificaten
string conn = "Data Source=.\\SQLEXPRESS;Initial Catalog=studentenCursussen;Integrated Security=True;";

// ✅ GOED: Voeg TrustServerCertificate=True toe aan de connectionstring
string conn = "Data Source=.\\SQLEXPRESS;Initial Catalog=studentenCursussen;Integrated Security=True;TrustServerCertificate=True;";
```
