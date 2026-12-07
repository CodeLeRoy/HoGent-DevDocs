---
type: begrip
slug: "state-pattern"
titel: "State Pattern (GoF)"
beginletter: "S"
vak: "SO2"
semester: "SEM2"
gerelateerde_vakken: ["C#", "Architectuur"]
tags: ["Design Patterns", "GoF", "State"]
---

# State Pattern (GoF)

Een gedragspatroon (behavioral design pattern) uit de Gang of Four (GoF) dat een object toestaat zijn gedrag te veranderen wanneer zijn interne toestand wijzigt. Het object lijkt daarbij van klasse te veranderen doordat de toestandsspecifieke logica wordt gedelegeerd naar afzonderlijke State-klassen.

### Over de vakken heen
Het State Pattern lost de nadelen van gigantische `switch-case` of `if-else` constructies op door elke toestand te modelleren als een eigen klasse die een gemeenschappelijke interface implementeert, in overeenstemming met het **Open/Closed Principle**.

### Codevoorbeeld
```csharp
public interface IKarakterState
{
    void BehandelInput(Karakter context);
}

public class SpringState : IKarakterState
{
    public void BehandelInput(Karakter context)
    {
        // Specifiek gedrag tijdens de sprong; transitie naar Vallend of Landend
        context.VeranderState(new ValState());
    }
}
```
