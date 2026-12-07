---
type: begrip
slug: "streamreader"
titel: "StreamReader"
beginletter: "S"
vak: "PRGB"
semester: "SEM1"
gerelateerde_vakken: ["PRGC#", "SYS", "DBS"]
tags: ["file-io", "streams", "system-io"]
---

# StreamReader

Een **StreamReader** is een klasse uit de namespace `System.IO` die ontworpen is om teksten en bestanden karakter per karakter of regel per regel sequentieel uit te lezen. Een StreamReader houdt intern een leescursor bij die automatisch opschuift naarmate methods zoals `ReadLine()` of `ReadToEnd()` worden aangeroepen. Omdat een StreamReader schaarse systeembronnen (file handles) vasthoudt, implementeert hij `IDisposable` en moet hij altijd netjes afgesloten worden.

### Over de vakken heen
* **C#:** Wordt vrijwel altijd gecombineerd met een `using`-statement om ervoor te zorgen dat de stream direct wordt gesloten (`.Close()`), zelfs indien er runtime-fouten optreden.
* **HTML/JS/TS:** In Node.js gebruikt men de `fs`-module en `readline` of `ReadableStream` om grote bestanden efficiënt in chunks te verwerken zonder het geheugen te overbelasten.
* **SQL:** Komt conceptueel overeen met een database-*cursor* die record na record door een queryresultaat loopt.
* **Git:** Git leest en verwerkt bestandswijzigingen intern als gecomprimeerde bytestreams via zlib.

### Codevoorbeeld
```csharp
using System.IO;

string pad = "test.txt";

// Veilig openen en uitlezen met behulp van using
using (StreamReader sr = new StreamReader(pad))
{
    while (!sr.EndOfStream)
    {
        string regel = sr.ReadLine();
        Console.WriteLine(regel);
    }
} // Hier wordt sr.Close() automatisch uitgevoerd
```
