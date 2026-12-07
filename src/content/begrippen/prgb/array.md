---
type: begrip
slug: "array"
titel: "Array"
beginletter: "A"
vak: "PRGB"
semester: "SEM1"
gerelateerde_vakken: ["PRGC#", "WBD", "DBS", "WEB2", "C# Programmeren", "Java", "Web 3"]
tags: ["datastructuren", "geheugen", "collecties", "basis"]
---

# Array

Een **array** is een geordende datastructuur waarin meerdere elementen onder één gemeenschappelijke variabelenaam worden bewaard en via een numerieke nul-gebaseerde index (startend bij `0`) kunnen worden opgevraagd of gewijzigd. In **C# (PRGB)** heeft een array een vaste lengte en bevatten alle elementen verplicht exact hetzelfde datatype; in **JavaScript (WEB2)** hebben arrays een dynamische grootte en kunnen ze waarden van verschillende datatypes gelijktijdig bevatten.

### Over de vakken heen
* **C# (PRGB):** Wordt genoteerd met rechte haken achter het type (bijvoorbeeld `int[]`); arrays zijn reference types en hebben een vaste `.Length`.
* **HTML/JS/TS (WEB2):** In tegenstelling tot C# of Java gedraagt een JavaScript-`Array` zich dynamisch van formaat (functioneel vergelijkbaar met een `` `List<T>` `` of `` `List<object>` `` in C#) en biedt hij ingebouwde mutatiemethoden zoals `.push()`, `.pop()`, `.shift()`, `.unshift()`, `.slice()` en `.splice()`, evenals de eigenschap `.length`.
* **SQL (DB):** In relationele databases worden meervoudige waarden niet in één arrayveld opgeslagen (1NF), maar genormaliseerd over meerdere rijen in een gerelateerde tabel; een array komt conceptueel overeen met een geordende resultatenset van rijen.
* **UML/ERD (SO1):** In klassendiagrammen wordt een verzameling elementen vaak voorgesteld via multipliciteit (bv. `0..*`) of als `namen: String[*]`.

### Codevoorbeeld
```csharp
// C# (PRGB): Declaratie en instantiatie van een array met vaste lengte
string[] werkdagen = new string[5];
werkdagen[0] = "maandag";
werkdagen[4] = "vrijdag";

Console.WriteLine($"Aantal dagen: {werkdagen.Length}");
Console.WriteLine($"Eerste werkdag: {werkdagen[0]}");
```

```javascript
// JavaScript (WEB2): Dynamische array met .push() en .length
let boodschappen = ["brood", "melk", "kaas"];
boodschappen.push("eieren"); // toevoegen achteraan
console.log(boodschappen.length); // 4
console.log(boodschappen[0]); // "brood"
```
