---
type: error
slug: "prg1-ado-transaction-unassigned"
foutcode: "System.InvalidOperationException: Execute requires the Command to have a Transaction object when the Connection assigned to the command is in a pending local transaction"
titel: "SqlCommand niet gekoppeld aan de actieve SqlTransaction"
vak: "PRG1"
semester: "SEM2"
gerelateerde_begrippen: ["ado-net", "repository-pattern"]
tags: ["ado-net", "sqltransaction", "transactions", "examenvalkuil"]
---

# System.InvalidOperationException: Execute requires Command to have a Transaction

### Waarom gebeurt dit?
Wanneer je via `connection.BeginTransaction()` een lokale databanktransactie start (bijvoorbeeld om consistent meerdere tabellen te updaten), vereist ADO.NET dat elk `SqlCommand` dat op die verbinding wordt uitgevoerd expliciet aan die specifieke transactie wordt gekoppeld via `cmd.Transaction = transaction;`. Vergeet je dit, dan weigert de driver de query uit te voeren.

### Hoe los je het meteen op?
Koppel na het starten van de transactie het transactie-object altijd expliciet toe aan de `Transaction`-property van **elk** `SqlCommand` dat binnen die scope draait, en vergeet niet `transaction.Rollback()` in een `catch`-blok aan te roepen.

```csharp
// ❌ FOUT: Het commando is niet gekoppeld aan de actieve transactie
SqlTransaction transaction = connection.BeginTransaction();
SqlCommand cmd = connection.CreateCommand();
cmd.CommandText = "INSERT INTO student (naam) VALUES (@naam)";
cmd.ExecuteNonQuery(); // 💥 CRASH: InvalidOperationException!

// ✅ GOED: Koppel de transactie expliciet aan het commando
SqlTransaction transaction = connection.BeginTransaction();
SqlCommand cmd = connection.CreateCommand();
cmd.Transaction = transaction; // Transactie toegekend!
cmd.CommandText = "INSERT INTO student (naam) VALUES (@naam)";
cmd.ExecuteNonQuery();
transaction.Commit();
```
