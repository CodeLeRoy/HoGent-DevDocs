---
type: begrip
slug: "verantwoordelijkheid"
titel: "Verantwoordelijkheid (Responsibility)"
beginletter: "V"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis 2", "Softwareontwerp 2"]
tags: ["oop", "architectuur"]
---

# Verantwoordelijkheid

Een verantwoordelijkheid is een contractuele plicht of taak die aan een klasse wordt toegewezen bij het verwezenlijken van de systeemfunctionaliteit. Het bepalen en evenwichtig verdelen van verantwoordelijkheden over klassen en lagen vormt de belangrijkste ontwerptaak in software engineering.

### Over de vakken heen
Samenhangende verantwoordelijkheden definiëren een **rol**. In architectuurpatronen zoals MVC of Clean Architecture worden verantwoordelijkheden strikt opgesplitst (bijvoorbeeld dataweergave in Views, bedrijfslogica in Models).

### Codevoorbeeld
```csharp
// Verantwoordelijkheid van 'Rapport': gemeten vitale waarden bijhouden
public class Rapport 
{
    private int _hartslag;
    private double _temperatuur;
}
```
