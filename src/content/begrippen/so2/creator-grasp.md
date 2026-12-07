---
type: begrip
slug: "creator-grasp"
titel: "Creator (GRASP)"
beginletter: "C"
vak: "SO2"
semester: "SEM2"
gerelateerde_vakken: ["C#", "UML/ERD"]
tags: ["GRASP", "Patterns", "OO"]
---

# Creator (GRASP)

Een GRASP-principe dat richtlijnen biedt voor de vraag: "Wie moet een nieuw object X instantiëren?". Klasse B mag klasse A aanmaken als B de instanties van A bevat, aggregeert, intensief gebruikt, of de initialisatiedata bezit om A te creëren.

### Over de vakken heen
In **C#** helpt dit vermijden dat willekeurige klassen met `new` rondslingeren. Het leidt tot lagere koppeling en logische containment, en vormt de theoretische basis voor Factory-patronen.

### Codevoorbeeld
```csharp
public class Raster
{
    private readonly List<Kasteel> _kastelen = new();
    
    // Raster bevat en aggregeert kastelen en is dus de Creator volgens GRASP
    public void VoegKasteelToe(Coordinate pos, int vlaggen, Color kleur)
    {
        _kastelen.Add(new Kasteel(pos, vlaggen, kleur));
    }
}
```
