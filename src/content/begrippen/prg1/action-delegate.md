---
type: begrip
slug: "action-delegate"
titel: "Action Delegate"
beginletter: "A"
vak: "PRG1"
semester: "SEM2"
gerelateerde_vakken: ["C#", "Web Development"]
tags: ["csharp", "delegates", "functional-programming", "callbacks"]
---

# Action Delegate

*Een `Action` is een generieke, ingebouwde delegate in C# die verwijst naar een methode die nul tot zestien parameters kan ontvangen, maar geen waarde retourneert (`void`). Het voorkomt dat ontwikkelaars voor elke afzonderlijke `void`-methode een eigen custom delegate-type moeten declareren. Hierdoor kunnen methoden en callbacks flexibel worden doorgegeven als argumenten aan andere methoden.*

### Over de vakken heen
In **C#** vervangt `Action` de handmatige delegate-declaraties voor acties zonder returnwaarde. In **HTML/JS/TS** is dit het equivalent van een callback-functie zonder returnwaarde (zoals in `addEventListener` of `forEach`). In **WPF** wordt het intensief benut voor event handlers en thread-dispatching.

### Codevoorbeeld
```csharp
// Action die een int ontvangt en op het scherm toont
Action<int> printGetal = getal => Console.WriteLine($"Waarde: {getal}");

// Aanroepen van de delegate
printGetal(100);
```
