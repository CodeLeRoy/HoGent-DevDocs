---
type: error
slug: "prg1-equals-unoverridden-contains"
foutcode: "Logische Fout / Test Failure: collectie.Contains(item) retourneert false voor identieke entiteit"
titel: "Equals() niet overschreven in domeinklassen bij gebruik in collecties of dictionaries"
vak: "PRG1"
semester: "SEM2"
gerelateerde_begrippen: ["gelaagde-architectuur", "repository-pattern", "unit-testing"]
tags: ["oop", "equals", "collections", "domeinmodel", "examenvalkuil"]
---

# Logische Fout: Contains() herkent identieke entiteit niet

### Waarom gebeurt dit?
In C# vergelijken reference types standaard op basis van **referentie-identiteit** (het geheugenadres). Wanneer een domeinobject (zoals `Product` of `Attraction`) opnieuw wordt geïnstantieerd of via de datalaag wordt ingelezen, heeft het een ander geheugenadres dan een reeds bestaand object in het domein. Zonder een override van `Equals` retourneert `Contains(item)` altijd `false`, en kunnen dictionaries duplicaten bevatten.

### Hoe los je het meteen op?
Overschrijf in de domeinklasse altijd de methode `public override bool Equals(object? obj)` (en `GetHashCode()`). Controleer op unieke sleutels (bijvoorbeeld `Id`, of de combinatie van identificerende velden conform de opgave).

```csharp
// ❌ FOUT: Geen Equals override; twee instanties met hetzelfde Id worden als verschillend gezien.

// ✅ GOED: Overschrijf Equals op basis van de unieke eigenschappen
public override bool Equals(object? obj)
{
    if (obj is Attraction other)
    {
        if (Id.HasValue && other.Id.HasValue)
        {
            return Id == other.Id;
        }
        return Name == other.Name && Organizer == other.Organizer;
    }
    return false;
}

public override int GetHashCode() => HashCode.Combine(Id, Name, Organizer);
```
