---
type: begrip
slug: "klasse"
titel: "Klasse (Class)"
beginletter: "K"
vak: "PRGB"
semester: "SEM1"
gerelateerde_vakken: ["PRGC#", "UML", "WBD", "SO1", "Programmeren Basis 1", "Programmeren Basis 2"]
tags: ["oop", "blauwdruk", "types", "uml"]
---

# Klasse (Class)

Een **klasse** is een zelfgedefinieerd datatype dat fungeert als de centrale, abstracte blauwdruk of "moule" voor het aanmaken van een verzameling gelijksoortige objecten. Een klasse bundelt toestand (informatie opgeslagen in attributen, datavelden of properties) en gedrag (operaties uitgedrukt in methods) in één afgebakende eenheid. Klassen modelleren concepten uit het domein en bestaan op compilatieniveau in de broncode om de structuur vast te leggen.

### Over de vakken heen
* **C# (PRGB):** Het fundament van de taal; elk uitvoerbaar stuk C#-code bevindt zich verplicht binnen een `class`. Waar de klasse fungeert als het recept, is het object het concrete gerecht dat tijdens de runtime in het RAM-geheugen wordt opgebouwd.
* **UML/ERD (SO1):** Het centrale element in UML-klassendiagrammen, opgedeeld in drie compartimenten: klassenaam (PascalCase), attributen/properties en operaties/methoden.
* **HTML/JS/TS (WEB1):** Sinds ES6 ondersteunt JavaScript native `class`-syntax; TypeScript voegt daar modifiers zoals `private` en `public` aan toe.
* **SQL (DB):** Komt conceptueel overeen met een tabelschema (`CREATE TABLE`), waarbij een object-instantie overeenkomt met een rij in die tabel.

### Codevoorbeeld
```csharp
class Persoon
{
    // Toestand (datavelden)
    private string _naam;

    // Gedrag (methods)
    public void SetNaam(string naam)
    {
        this._naam = naam;
    }

    public string GetNaam()
    {
        return this._naam;
    }
}
```
