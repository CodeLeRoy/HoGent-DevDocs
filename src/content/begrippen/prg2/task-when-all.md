---
type: begrip
slug: "task-when-all"
titel: "Task.WhenAll"
beginletter: "T"
vak: "PRG2"
semester: "SEM3"
gerelateerde_vakken: ["C#", "HTML/JS/TS"]
tags: ["asynchroon", "parallel", "concurrency"]
---

# Task.WhenAll

*Een statische hulpmethode in C# die wacht tot een verzameling van meerdere asynchrone taken allemaal zijn voltooid. Hiermee kunnen onafhankelijke bewerkingen gelijktijdig (concurrent) worden gestart.*

### Over de vakken heen
Dit is het exacte .NET C#-equivalent van `Promise.all([p1, p2])` in **JavaScript**. Het voorkomt dat onafhankelijke netwerk- of databasetaken onnodig sequentieel achter elkaar worden afgewacht.

### Codevoorbeeld
```csharp
Task<Customer> customerTask = _customerRepo.GetByIdAsync(id);
Task<List<Order>> ordersTask = _orderRepo.GetOrdersForCustomerAsync(id);

// Beide queries lopen parallel; we wachten op beide tegelijk
await Task.WhenAll(customerTask, ordersTask);

var customer = await customerTask;
var orders = await ordersTask;
```
