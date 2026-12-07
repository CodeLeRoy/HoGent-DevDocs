---
type: begrip
slug: "game-loop"
titel: "Game Loop (MonoGame)"
beginletter: "G"
vak: "SO2"
semester: "SEM2"
gerelateerde_vakken: ["C#", "HTML/JS/TS"]
tags: ["MonoGame", "Loop", "Real-time"]
---

# Game Loop (MonoGame)

De continue lus die het hart vormt van een interactieve game en doorgaans 60 keer per seconde draait. De loop splitst de logica strikt op in twee fases: `Update` (invoer verwerken, fysica berekenen, toestanden bijwerken) en `Draw` (sprites en achtergronden op het scherm tekenen).

### Over de vakken heen
In JavaScript game libraries (HTML5 Canvas) is dit identiek aan `requestAnimationFrame` met een tick-functie. In UI-frameworks (zoals MAUI) is rendering meestal event-gedreven, terwijl games continu itereren.

### Codevoorbeeld
```csharp
protected override void Update(GameTime gameTime)
{
    // 1. Logica en toestand updaten
    _huidigeState.Update(gameTime);
    base.Update(gameTime);
}

protected override void Draw(GameTime gameTime)
{
    // 2. Scherm leegmaken en visueel tekenen
    GraphicsDevice.Clear(Color.CornflowerBlue);
    _spriteBatch.Begin();
    _huidigeState.Draw(_spriteBatch);
    _spriteBatch.End();
    base.Draw(gameTime);
}
```
