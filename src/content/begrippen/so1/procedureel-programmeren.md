---
type: begrip
slug: "procedureel-programmeren"
titel: "Procedureel programmeren"
beginletter: "P"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis 1"]
tags: ["paradigma", "functies"]
---

# Procedureel programmeren

Procedureel programmeren is een programmeerparadigma waarin een groot vraagstuk wordt opgesplitst in kleinere, herbruikbare subroutines, procedures of functies. In tegenstelling tot functioneel programmeren mogen procedures globale toestand aanpassen (side-effects zijn gangbaar), en data en methoden zijn strikt van elkaar gescheiden.

### Over de vakken heen
In **Programmeren Basis 1** leer je de basis hiervan door code onder te brengen in statische methoden (`static void DoeIets()`) voordat er met instantieerbare klassen en objecten wordt gewerkt.

### Codevoorbeeld
```csharp
// Data en procedures zijn gescheiden
public static class BankModule 
{
    private static decimal saldo = 1000;
    public static void HaalAf(decimal bedrag) => saldo -= bedrag;
    public static decimal GetSaldo() => saldo;
}
```
