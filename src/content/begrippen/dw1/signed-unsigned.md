---
type: begrip
slug: "signed-unsigned"
titel: "Signed versus Unsigned"
beginletter: "S"
vak: "DW1"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis", "Databasebeheer"]
tags: ["datatypes", "talstelsels", "bits", "csharp"]
---

# Signed versus Unsigned

*Signed en unsigned geven aan of een numeriek datatype zowel negatieve als positieve getallen kan bevatten, dan wel uitsluitend positieve getallen. Bij signed types reserveert de computer de meest linkse bit als tekenbit (via tweecomplement), waardoor het bereik verschuift van negatief naar positief bij hetzelfde aantal bits.*

### Over de vakken heen
In **C#** heb je paren zoals `int` (signed, -2.147.483.648 t/m 2.147.483.647) versus `uint` (unsigned, 0 t/m 4.294.967.295), en `short` versus `ushort`. In **SQL** kom je unsigned types tegen bij databases zoals MySQL om id-tellers een twee keer zo groot positief bereik te geven.

### Codevoorbeeld
```csharp
sbyte signedByte   = -128; // Bereik: -128 tot +127
byte  unsignedByte =  255; // Bereik:    0 tot +255
```
