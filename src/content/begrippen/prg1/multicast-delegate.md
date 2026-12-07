---
type: begrip
slug: "multicast-delegate"
titel: "Multicast Delegate"
beginletter: "M"
vak: "PRG1"
semester: "SEM2"
gerelateerde_vakken: ["C#", "WPF"]
tags: ["csharp", "delegates", "events"]
---

# Multicast Delegate

*Een multicast delegate is een delegate-instantie die verwijst naar meerdere methoden tegelijk via een interne aanroeplijst (invocation list). Met behulp van de `+=` operator kunnen extra methoden worden geregistreerd, en via `-=` kunnen ze weer worden ontkoppeld. Zodra de delegate wordt aangeroepen, worden alle gekoppelde methoden in volgorde van registratie uitgevoerd.*

### Over de vakken heen
Multicast delegates vormen de technische basis van het **event-mechanisme** in C# en WPF: meerdere event listeners kunnen zich abonneren op één interactie (zoals een klik op een knop of een venstersluiting).

### Codevoorbeeld
```csharp
Action notificatie = ToonMelding;
notificatie += SchrijfNaarLog;

// Roept zowel ToonMelding als SchrijfNaarLog aan
notificatie();

// Verwijderen van een specifieke handler
notificatie -= SchrijfNaarLog;
```
