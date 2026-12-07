---
type: begrip
slug: "kestrel"
titel: "Kestrel"
beginletter: "K"
vak: "PRG2"
semester: "SEM3"
gerelateerde_vakken: ["PRG1"]
tags: ["hosting", "webserver", "asp.net-core"]
---

# Kestrel

*De ingebouwde, snelle en platformonafhankelijke webserver van ASP.NET Core. Het luistert naar inkomende HTTP-verzoeken via het netwerk en geeft deze door aan de verwerkingspijplijn (middleware) van de applicatie.*

### Over de vakken heen
In eerdere omgevingen werd vaak IIS of Apache gebruikt. In **PRG2** start Kestrel direct op wanneer je de applicatie runt, waardoor je API out-of-the-box draait op zowel Windows, macOS als Linux (Docker).

### Codevoorbeeld
```csharp
// Program.cs configureert en start Kestrel
var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.Run(); // Kestrel begint te luisteren op poort (bv. http://localhost:5000)
```
