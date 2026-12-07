---
type: error
slug: "so2-monogame-state-nullreference"
foutcode: "System.NullReferenceException: Object reference not set to an instance of an object (in Game.Update of Draw)"
titel: "Toestand niet geïnitialiseerd in State Machine"
vak: "SO2"
semester: "SEM2"
gerelateerde_begrippen: ["state-pattern", "finite-state-machine", "game-loop"]
tags: ["MonoGame", "State Pattern", "NullReferenceException"]
---

# System.NullReferenceException: Object reference not set to an instance of an object (in Game.Update of Draw)

### Waarom gebeurt dit?
In een op het State Pattern gebaseerde architectuur delegeert de `Game.Update()` en `Game.Draw()` direct naar de huidige actieve toestand (`_huidigeState.Update(gameTime)`). Wanneer de initiële toestand in `Initialize()` of `LoadContent()` niet expliciet wordt gezet, wijst `_huidigeState` naar `null` zodra de Game Loop de eerste frame probeert te draaien.

### Hoe los je het meteen op?
Wijs bij het opstarten of initialiseren van het spel altijd direct een geldige begintoestand (zoals `MenuState` of `StartScreenState`) toe aan de context.

**❌ Fout (initiële toestand ontbreekt bij het starten van de loop):**
```csharp
public class MijnSpel : Game
{
    private IGameState _huidigeState; // Blijft null!

    protected override void Update(GameTime gameTime)
    {
        _huidigeState.Update(gameTime); // Knalt met NullReferenceException
        base.Update(gameTime);
    }
}
```

**✅ Goed (begintoestand expliciet toekennen):**
```csharp
public class MijnSpel : Game
{
    private IGameState _huidigeState;

    protected override void Initialize()
    {
        base.Initialize();
        VeranderState(new MenuState(this)); // Altijd direct instellen
    }

    public void VeranderState(IGameState nieuweState) => _huidigeState = nieuweState;
}
```
