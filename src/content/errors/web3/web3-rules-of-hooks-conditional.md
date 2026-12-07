---
type: error
slug: "web3-rules-of-hooks-conditional"
foutcode: "React Hook \"useState\" is called conditionally. React Hooks must be called in the exact same order in every component render."
titel: "React Hook conditioneel of binnen een lus aangeroepen"
vak: "WEB3"
semester: "SEM3"
gerelateerde_begrippen: ["state", "use-effect", "react-hook-form"]
tags: ["react", "hooks", "rules-of-hooks", "compiler-error"]
---

# React Hook "useState" is called conditionally. React Hooks must be called in the exact same order in every component render.

### Waarom gebeurt dit?
React houdt hooks intern niet bij op basis van hun naam, maar op basis van een interne teller en de exacte volgorde waarin ze tijdens het renderen worden aangeroepen. Als je een hook binnen een `if`-statement, een lus (`for`) of na een vroege `return` plaatst, verandert het aantal of de volgorde van de hooks tussen twee renders. Hierdoor koppelt React de state van de ene hook per ongeluk aan een heel andere variabele.

### Hoe los je het meteen op?
Plaats alle hooks altijd op het allerhoogste niveau van de componentfunctie, vóór eventuele condities of vroege returns.

```typescript
// ❌ FOUT: hook staat binnen een conditie
const UserProfile = ({ isLoggedIn }: { isLoggedIn: boolean }) => {
  if (!isLoggedIn) {
    return <p>Log eerst in</p>;
  }
  const [user, setUser] = useState<User | null>(null);
  return <div>{user?.name}</div>;
};

// ✅ GOED: hook staat altijd bovenaan; vroege return komt pas erna
const UserProfile = ({ isLoggedIn }: { isLoggedIn: boolean }) => {
  const [user, setUser] = useState<User | null>(null);

  if (!isLoggedIn) {
    return <p>Log eerst in</p>;
  }
  return <div>{user?.name}</div>;
};
```
