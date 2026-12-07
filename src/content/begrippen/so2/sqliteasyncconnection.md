---
type: begrip
slug: "sqliteasyncconnection"
titel: "SQLiteAsyncConnection"
beginletter: "S"
vak: "SO2"
semester: "SEM2"
gerelateerde_vakken: ["DB", "PRG1"]
tags: ["Opslag", "SQLite", "Database"]
---

# SQLiteAsyncConnection

Een klasse uit de `sqlite-net-pcl` library die asynchrone CRUD-operaties uitvoert op een lokaal SQLite-bestand op het apparaat. Omdat database-I/O asynchroon verloopt via methoden zoals `InsertAsync` of `` `Table<T>().ToListAsync()` ``, bevriest de UI nooit.

### Over de vakken heen
In het vak **Databases/SQL** schrijf je handmatig queries; deze C#-klasse biedt een ingebouwde micro-ORM die tabellen automatisch genereert aan de hand van C#-klassenattributen (`[PrimaryKey]`, `[AutoIncrement]`).

### Codevoorbeeld
```csharp
var db = new SQLiteAsyncConnection(padNaarDb);
await db.CreateTableAsync<KasteelDataModel>();
List<KasteelDataModel> lijst = await db.Table<KasteelDataModel>().ToListAsync();
```
