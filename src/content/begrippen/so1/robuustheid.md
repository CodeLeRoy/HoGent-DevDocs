---
type: begrip
slug: "robuustheid"
titel: "Robuustheid (Robustness)"
beginletter: "R"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis 2"]
tags: ["kwaliteitsfactoren", "exceptions"]
---

# Robuustheid

Robuustheid is een externe kwaliteitsfactor die beschrijft hoe adequaat een programma reageert op abnormale situaties, ongeldige invoer en onverwachte omgevingsfouten zonder fataal te crashen.

### Over de vakken heen
In **C#** verhoog je de robuustheid door gebruik te maken van defensieve validatie, gestructureerde `try-catch`-foutafhandeling en nullable reference types.

### Codevoorbeeld
```csharp
// Robuust omgaan met ongeldige invoer via argument-validatie
public void Stort(decimal bedrag) 
{
    if (bedrag <= 0) 
        throw new ArgumentOutOfRangeException(nameof(bedrag), "Bedrag moet positief zijn.");
    _saldo += bedrag;
}
```
