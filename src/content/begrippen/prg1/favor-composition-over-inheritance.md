---
type: begrip
slug: "favor-composition-over-inheritance"
titel: "Favor Composition Over Inheritance"
beginletter: "F"
vak: "PRG1"
semester: "SEM2"
gerelateerde_vakken: ["Object-Oriented Programming", "UML"]
tags: ["ontwerpprincipes", "compositie", "overerving"]
---

# Favor Composition Over Inheritance

*Dit ontwerpprincipe raadt aan om functionaliteit te hergebruiken door objecten samen te stellen uit andere componenten (has-a relatie) in plaats van klassen van elkaar te laten overerven (is-a relatie). Overerving leidt vaak tot starre structuren waarbij subklassen gedwongen worden methoden over te nemen die ze niet nodig hebben. Compositie biedt meer flexibiliteit doordat gedrag tijdens runtime dynamisch kan worden gewijzigd.*

### Over de vakken heen
In **UML**-klassendiagrammen vertaalt dit zich naar het vervangen van een gesloten overervingspijl door een associatie-, aggregatie- of compositierelatie. In **SQL/ERD** sluit dit aan bij het koppelen van tabellen via foreign keys in plaats van monolithische entiteiten te creëren.

### Codevoorbeeld
```csharp
// Compositie: Bestelling HEEFT een lijst van producten (geen overerving)
public class Bestelling
{
    private List<Product> _producten = new List<Product>();

    public void VoegToe(Product p) => _producten.Add(p);
}
```
