---
type: begrip
slug: "gestructureerd-programmeren"
titel: "Gestructureerd programmeren"
beginletter: "G"
vak: "SO1"
semester: "SEM1"
gerelateerde_vakken: ["Programmeren Basis 1"]
tags: ["paradigma", "control-flow"]
---

# Gestructureerd programmeren

Gestructureerd programmeren is een programmeerdiscipline die code overzichtelijk en voorspelbaar maakt door uitsluitend gebruik te maken van drie basisstructuren: sequentie, selectie (`if/else`) en iteratie (`for/while`). Een belangrijk uitgangspunt is het vermijden van onvoorwaardelijke sprongen (`GOTO`) en het hanteren van één entry- en één exitpunt per codeblok.

### Over de vakken heen
Het vormt het fundament van **Programmeren Basis 1**: voordat je met klassen of functies werkt, leer je complexe vraagstukken ontrafelen met nette lussen en condities.

### Codevoorbeeld
```csharp
// Cursusvoorbeeld gestructureerde controle-flow (één entry, één exit)
public int TelPositieveGetallen(List<int> getallenLijst) 
{
    int teller = 0; // Sequentie
    foreach (int getal in getallenLijst) { // Iteratie
        if (getal > 0) { // Selectie
            teller++;
        }
    }
    return teller; // Exit
}
```
