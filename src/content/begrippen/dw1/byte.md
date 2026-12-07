---
type: begrip
slug: "byte"
titel: "Byte"
beginletter: "B"
vak: "DW1"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis", "Databasebeheer"]
tags: ["talstelsels", "geheugen", "data"]
---

# Byte

*Een byte is een vaste groep van 8 opeenvolgende bits. Met één byte kunnen precies 256 (\(2^8\)) verschillende combinaties of waarden (decimaal 0 t/m 255) worden voorgesteld.*

### Over de vakken heen
In **C#** bestaat het primitieve datatype `byte` (8-bit unsigned integer met bereik 0–255) en `sbyte` (signed, bereik -128 tot 127). In **SQL** en **Netwerkcommunicatie** verwerk je binaire payloads (zoals afbeeldingen of bestanden) via byte-arrays (`byte[]` in C# of `VARBINARY` in SQL).

### Codevoorbeeld
```csharp
// Een byte in C#
byte maximumWaarde = 255;
```
