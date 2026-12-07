---
type: begrip
slug: "garbage-collection"
titel: "Garbage Collection"
beginletter: "G"
vak: "PRGB"
semester: "SEM1"
gerelateerde_vakken: ["PRGC#", "SYS"]
tags: ["geheugenbeheer", "runtime", ".net"]
---

# Garbage Collection

De **Garbage Collector** is een automatisch achtergrondproces binnen de .NET Runtime dat het werkgeheugen beheert en opschoont. Zodra een object in het geheugen door geen enkele actieve variabele of referentie meer kan worden bereikt (onbereikbare data), wordt het als afval (*garbage*) beschouwd. De Garbage Collector scant het geheugen op gezette tijdstippen en geeft deze niet meer gebruikte geheugenruimte automatisch vrij.

### Over de vakken heen
* **C#:** Volledig automatisch; programmeurs hoeven objecten niet handmatig uit het geheugen te wissen zoals in C++.
* **HTML/JS/TS:** De V8-engine van browsers en Node.js beschikt over een identiek mark-and-sweep garbage collection mechanisme voor JavaScript-objecten.
* **SQL:** Databases beheren hun eigen buffer pools en geheugen voor transacties en query-plannen.
* **Git:** Git heeft een expliciet commando `git gc` (garbage collection) om onbereikbare commits en losse objecten uit de `.git`-map op te schonen.

### Codevoorbeeld
```csharp
class Rechthoek { public int Breedte { get; set; } }

// Twee objecten worden aangemaakt
Rechthoek r1 = new Rechthoek();
Rechthoek r2 = new Rechthoek();

// r2 wijst nu naar het object van r1
r2 = r1; 
// Het oorspronkelijke object waar r2 naar verwees heeft geen referenties meer
// en zal automatisch worden opgeruimd door de Garbage Collector.
```
