---
type: begrip
slug: "state"
titel: "State (useState)"
beginletter: "S"
vak: "WEB3"
semester: "SEM3"
gerelateerde_vakken: ["Web 2", "C# (WPF/Blazor)"]
tags: ["react", "state-management", "hooks", "reactiviteit"]
---

# State (useState)

State is het interne geheugen van een React-component waarmee gegevens worden bewaard die tussen renders door moeten blijven bestaan en waarvan wijzigingen de UI automatisch opnieuw laten tekenen. Via de `useState`-hook declareer je een state-variabele en een bijbehorende setter-functie. Wanneer de setter wordt aangeroepen, plant React een nieuwe render-cyclus in (trigger, render, commit) om het scherm bij te werken naar de nieuwe toestand.

### Over de vakken heen
In traditionele **JavaScript (Web 2)** paste je direct de DOM aan via `document.getElementById().textContent = ...`. In **C# WPF of Blazor** komt React state overeen met properties die `INotifyPropertyChanged` implementeren of component parameters met tweewegsbinding.

### Codevoorbeeld
```typescript
import { useState } from 'react';

export const Counter = () => {
  const [count, setCount] = useState<number>(0);

  // Gebruik van een functionele updater bij afhankelijkheid van vorige waarde
  const handleIncrement = () => {
    setCount(prevCount => prevCount + 1);
  };

  return (
    <button onClick={handleIncrement}>
      Aantal: {count}
    </button>
  );
};
```
