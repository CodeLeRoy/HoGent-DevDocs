---
type: begrip
slug: "destructuring"
titel: "Destructuring"
beginletter: "D"
vak: "WEB3"
semester: "SEM3"
gerelateerde_vakken: ["Web 2", "Python", "C#"]
tags: ["javascript", "es6", "clean-code"]
---

# Destructuring

Destructuring is een JavaScript- en TypeScript-syntax waarmee je eigenschappen uit objecten of elementen uit arrays direct uitpakt en toekent aan afzonderlijke variabelen. Dit vermijdt repetitieve dot-notaties en verhoogt de leesbaarheid van functies en React-componenten. Bij arrays bepaalt de volgorde de toewijzing, terwijl bij objecten de eigenschapsnaam bepalend is.

### Over de vakken heen
In **C#** (vanaf C# 7) en **Python** bestaat een vergelijkbaar concept onder de namen *tuple deconstruction* of *unpacking* (bv. `(x, y) = point`). In Web 3 is destructuring de standaardmanier om React props en hook-resultaten (zoals `[value, setValue]`) te consumeren.

### Codevoorbeeld
```typescript
// Object destructuring bij component props
interface UserCardProps {
  user: { name: string; email: string };
}

export const UserCard = ({ user: { name, email } }: UserCardProps) => {
  return <div>{name} ({email})</div>;
};

// Array destructuring
const [firstItem, ...rest] = ['React', 'TypeScript', 'Node'];
```
