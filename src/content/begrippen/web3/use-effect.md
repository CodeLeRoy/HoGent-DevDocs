---
type: begrip
slug: "use-effect"
titel: "useEffect"
beginletter: "U"
vak: "WEB3"
semester: "SEM3"
gerelateerde_vakken: ["Web 2", "Besturingssystemen"]
tags: ["react", "hooks", "side-effects", "lifecycle"]
---

# useEffect

`useEffect` is een React-hook waarmee je neveneffecten (side effects) uitvoert die buiten de pure renderinglogica vallen, zoals handmatige DOM-manipulaties, timers of het opzetten van event listeners. De hook accepteert een effectfunctie en een dependency array; het effect wordt alleen opnieuw uitgevoerd wanneer één van de vermelde afhankelijkheden gewijzigd is. Indien de functie een callback retourneert, fungeert deze als cleanup-functie bij het ontkoppelen (unmounten) van het component.

### Over de vakken heen
In klassieke React-klassecomponenten verving dit methodes zoals `componentDidMount`, `componentDidUpdate` en `componentWillUnmount`. In desktopontwikkeling (**C# WPF / WinForms**) is dit vergelijkbaar met het koppelen en ontkoppelen van event handlers bij het openen en sluiten van een venster (`Window_Loaded` en `Window_Closed`).

### Codevoorbeeld
```typescript
import { useEffect, useState } from 'react';

export const WindowTracker = () => {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);

    // Cleanup-functie: voorkomt memory leaks bij unmount
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []); // Lege dependency array = één keer uitvoeren bij mount

  return <p>Vensterbreedte: {width}px</p>;
};
```
