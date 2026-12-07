---
type: error
slug: "so1-csharp-cs0144-cannot-create-instance-abstract-class"
foutcode: "CS0144"
titel: "Cannot create an instance of the abstract type or interface 'Type'"
vak: "SO1"
semester: "SEM1"
gerelateerde_begrippen: ["abstracte-klasse", "interface", "polymorfisme"]
tags: ["csharp", "compiler-error", "oop"]
---

# CS0144: Cannot create an instance of the abstract type or interface

### Waarom gebeurt dit?
Je probeert rechtstreeks een object te instantiëren via het `new`-sleutelwoord van een klasse die als `abstract` is gedefinieerd of van een `interface`. Omdat abstracte types onvolledig zijn (ze missen concrete methodelijven), weigert de C#-compiler dit object op de heap te plaatsen.

### Hoe los je het meteen op?
Instantieer altijd een **concrete subklasse** die alle abstracte members volledig implementeert, en ken deze eventueel toe aan een variabele van het abstracte type (subtype polymorfisme).

❌ **Fout:**
```csharp
// CS0144: Figuur is abstract en kan niet rechtstreeks worden aangemaakt
Figuur f = new Figuur(); 
```

✅ **Goed:**
```csharp
// Instantiëren van de concrete subklasse Cirkel
Figuur f = new Cirkel(radius: 4.5); 
```
