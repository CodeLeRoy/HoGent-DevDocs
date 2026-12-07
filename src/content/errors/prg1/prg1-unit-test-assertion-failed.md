---
type: error
slug: "prg1-unit-test-assertion-failed"
foutcode: "Xunit.Sdk.ThrowsException: Assert.Throws() Failure - Did not throw expected exception"
titel: "Domeinmodel gooit niet de vereiste custom exception bij ongeldige invoer"
vak: "PRG1"
semester: "SEM2"
gerelateerde_begrippen: ["fact-attribute", "theory-and-inlinedata", "test-driven-development", "xunit"]
tags: ["unit-testing", "xunit", "exceptions", "tdd"]
---

# Xunit.Sdk.ThrowsException: Assert.Throws() Failure

### Waarom gebeurt dit?
In test-driven development (TDD) en binnen de opgaven van PRG1 wordt geëist dat ongeldige waarden (zoals `id <= 0`, negatieve prijzen, of lege strings) onmiddellijk worden afgekeurd met een specifieke domein-exception (bijv. `BestellingException`). Als de property-setter de ongeldige waarde stilzwijgend accepteert of een generieke systeem-exception gooit (zoals `NullReferenceException`), faalt de testassertie `Assert.Throws<BestellingException>(...)`.

### Hoe los je het meteen op?
Bouw expliciete guard clauses in binnen de constructor of de property-setter van de domeinklasse en gooi exact de gedefinieerde custom exception.

```csharp
// ❌ FOUT: Auto-property accepteert ongeldige waarden zonder controle
public int Id { get; set; }

// ✅ GOED: Valideer de waarde en gooi de gevraagde custom exception
private int id;
public int Id
{
    get => id;
    set
    {
        if (value <= 0)
        {
            throw new BestellingException("Id moet strikt positief zijn.");
        }
        id = value;
    }
}
```
