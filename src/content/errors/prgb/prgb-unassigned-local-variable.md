---
type: error
slug: "prgb-unassigned-local-variable"
foutcode: "CS0165"
titel: "Gebruik van een niet-geïnitialiseerde lokale variabele"
vak: "PRGB"
semester: "SEM1"
gerelateerde_begrippen: ["variabele", "klasse"]
tags: ["compiler-error", "scope", "initialisatie"]
---

# CS0165: Use of unassigned local variable

### Waarom gebeurt dit?
In C# krijgen lokale variabelen binnen een method niet automatisch een standaardwaarde (in tegenstelling tot datavelden binnen een klasse). De compiler controleert via *definite assignment* of een variabele gegarandeerd een waarde heeft gekregen op elk mogelijk uitvoeringspad voordat deze wordt uitgelezen. Als een toekenning bijvoorbeeld alleen binnen een `if`-blok staat zonder sluitende `else`, weigert de compiler de code te compileren.

### Hoe los je het meteen op?
Geef de variabele meteen bij de declaratie een zinnige beginwaarde (zoals `0`, `""`, `false` of `null`) of voorzie een sluitende `else`-tak.

```csharp
int bonus;
bool isFeestdag = true;

// ❌ FOUT: als isFeestdag false is, heeft 'bonus' nooit een waarde gekregen
if (isFeestdag)
{
    bonus = 50;
}
Console.WriteLine(bonus); // Compilerfout CS0165

// ✅ GOED: geef een standaard startwaarde
int bonus = 0;
if (isFeestdag)
{
    bonus = 50;
}
Console.WriteLine(bonus);
```
