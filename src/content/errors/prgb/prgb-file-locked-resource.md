---
type: error
slug: "prgb-file-locked-resource"
foutcode: "System.IO.IOException"
titel: "Bestand geblokkeerd door een actieve stream"
vak: "PRGB"
semester: "SEM1"
gerelateerde_begrippen: ["streamreader", "using-statement", "interface"]
tags: ["file-io", "streams", "runtime-exception"]
---

# System.IO.IOException: 'The process cannot access the file because it is being used by another process.'

### Waarom gebeurt dit?
Wanneer een `StreamReader` of `StreamWriter` wordt geopend, plaatst het besturingssysteem een vergrendeling (*file lock*) op dat bestand om conflicterende schrijfacties te vermijden. Als je vergeet de stream af te sluiten (of als een runtimefout optreedt voordat `.Close()` wordt bereikt), blijft het bestand bezet. Een volgende lees- of schrijfactie naar hetzelfde bestand faalt dan direct.

### Hoe los je het meteen op?
Plaats stream-objecten altijd binnen een `using (...)` statement. Het using-statement garandeert dat de stream direct en automatisch wordt ontgrendeld en gesloten zodra het blok eindigt, zelfs bij fouten.

```csharp
using System.IO;

// ❌ FOUT: bestand blijft vergrendeld als er hierna een fout optreedt vóór Close()
StreamReader sr = new StreamReader("data.txt");
string inhoud = sr.ReadToEnd();
// sr.Close(); // Vergeten of overgeslagen door een exception!

// ✅ GOED: using garandeert vrijgave van de file handle
using (StreamReader sr = new StreamReader("data.txt"))
{
    string tekst = sr.ReadToEnd();
    Console.WriteLine(tekst);
} // Hier wordt de lock automatisch en gegarandeerd opgeheven
```
