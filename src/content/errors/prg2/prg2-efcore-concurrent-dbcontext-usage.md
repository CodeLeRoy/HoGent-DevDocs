---
type: error
slug: "prg2-efcore-concurrent-dbcontext-usage"
foutcode: "System.InvalidOperationException: A second operation was started on this context instance before a previous operation completed"
titel: "Gelijktijdig gebruik van dezelfde DbContext-instantie over threads heen"
vak: "PRG2"
semester: "SEM3"
gerelateerde_begrippen: ["dbcontext", "add-scoped", "task-when-all"]
tags: ["ef-core", "concurrency", "threading"]
---

# System.InvalidOperationException: A second operation was started on this context instance before a previous operation completed

### Waarom gebeurt dit?
Een EF Core `DbContext` is **niet thread-safe**. Wanneer je met `Task.WhenAll` meerdere database-operaties gelijktijdig probeert uit te voeren die gebruikmaken van dezelfde geïnjecteerde `DbContext`-instantie (die per request scoped is), probeert EF Core twee queries tegelijkertijd over dezelfde connectie te sturen.

### Hoe los je het meteen op?
Voer EF Core queries op dezelfde `DbContext` sequentieel uit met `await`, of maak afzonderlijke contextinstanties (bijvoorbeeld via `IDbContextFactory`) als parallelle uitvoering noodzakelijk is.

```csharp
// ❌ FOUT: Twee taken starten tegelijkertijd op dezelfde DbContext
var task1 = _context.Customers.ToListAsync();
var task2 = _context.Orders.ToListAsync();
await Task.WhenAll(task1, task2); // Crasht! DbContext is niet thread-safe

// ✅ GOED: Wacht queries sequentieel af
var customers = await _context.Customers.ToListAsync();
var orders = await _context.Orders.ToListAsync();
```
