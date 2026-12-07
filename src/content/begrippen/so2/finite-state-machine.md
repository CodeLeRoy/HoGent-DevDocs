---
type: begrip
slug: "finite-state-machine"
titel: "Finite State Machine (FSM)"
beginletter: "F"
vak: "SO2"
semester: "SEM2"
gerelateerde_vakken: ["C#", "Algoritmen"]
tags: ["MonoGame", "State Pattern", "Games"]
---

# Finite State Machine (FSM)

Een wiskundig en architecturaal model van een systeem dat zich op elk moment in precies één van een eindig aantal toestanden (states) bevindt. Het systeem verandert van toestand (transitie) als reactie op externe inputs of triggers, wat complexe if/else-spaghetti voorkomt.

### Over de vakken heen
In game development (**MonoGame**, Unity) stuurt een FSM personagegedrag aan (bv. Idle, Walking, Jumping, Attacking). In frontendontwikkeling kom je dit tegen in statecharts (zoals XState) of formulier-validatiestatussen.

### Codevoorbeeld
```csharp
public enum PlayerState { Idle, Running, Jumping, Attacking }

// Eenvoudige FSM via enum; in geavanceerde scenario's vervangen door het State Pattern
if (huidigeState == PlayerState.Idle && keyboard.IsKeyDown(Keys.Space))
{
    huidigeState = PlayerState.Jumping;
}
```
