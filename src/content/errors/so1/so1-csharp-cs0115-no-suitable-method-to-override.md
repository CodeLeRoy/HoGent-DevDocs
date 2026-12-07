---
type: error
slug: "so1-csharp-cs0115-no-suitable-method-to-override"
foutcode: "CS0115"
titel: "'AfgeleideKlasse.Methode()': no suitable method found to override"
vak: "SO1"
semester: "SEM1"
gerelateerde_begrippen: ["redefinition", "abstracte-klasse", "polymorfisme"]
tags: ["csharp", "compiler-error", "oop"]
---

# CS0115: No suitable method found to override

### Waarom gebeurt dit?
Deze C#-compilerfout treedt op wanneer een subklasse een methode tracht te overschrijven met `override`, maar de basisklasse geen overeenkomstige methode heeft die gemarkeerd is als `virtual`, `abstract` of `override`. Dit wijst op een typefout in de naam/parameters of het vergeten van het `virtual`/`abstract` sleutelwoord in de basisklasse.

### Hoe los je het meteen op?
1. Controleer of de methode in de basisklasse het keyword `virtual` of `abstract` bevat.
2. Zorg dat methodenaam, returntype en alle parametertypes exact overeenstemmen.

❌ **Fout:**
```csharp
public class Figuur 
{
    // Ontbreekt 'abstract' of 'virtual'
    public double BerekenOppervlakte() => 0; 
}

public class Cirkel : Figuur 
{
    // CS0115: geen geschikte methode gevonden om te overriden
    public override double BerekenOppervlakte() => Math.PI * 5 * 5; 
}
```

✅ **Goed:**
```csharp
public abstract class Figuur 
{
    public abstract double BerekenOppervlakte(); // Toegankelijk voor override
}

public class Cirkel : Figuur 
{
    public override double BerekenOppervlakte() => Math.PI * 5 * 5; // Geldig
}
```
