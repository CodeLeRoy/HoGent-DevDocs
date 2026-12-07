---
type: begrip
slug: "task"
titel: "Task & Task<T>"
beginletter: "T"
vak: "PRG2"
semester: "SEM3"
gerelateerde_vakken: ["C#", "HTML/JS/TS"]
tags: ["asynchroon", "threading", "dotnet"]
---

# `Task` & `Task<T>`

*Een type in het .NET-framework dat een asynchrone bewerking vertegenwoordigt. Een `Task` staat voor een operatie die geen waarde teruggeeft (analoog aan `void`), terwijl `` `Task<T>` `` een operatie voorstelt die uiteindelijk een waarde van het type `T` oplevert.*

### Over de vakken heen
Komt rechtstreeks overeen met het `Promise`-concept in **JavaScript / TypeScript**: het vertegenwoordigt een belofte dat er in de toekomst een resultaat of foutmelding beschikbaar zal zijn.

### Codevoorbeeld
```csharp
// Asynchrone methode die een lijst van artikelen oplevert
public async Task<List<Product>> GetAllProductsAsync()
{
    return await _context.Products.ToListAsync();
}
```
