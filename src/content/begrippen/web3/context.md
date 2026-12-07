---
type: begrip
slug: "context"
titel: "Context (React)"
beginletter: "C"
vak: "WEB3"
semester: "SEM3"
gerelateerde_vakken: ["C#", "Software Architecture"]
tags: ["react", "state-management", "hooks", "dependency-injection"]
---

# Context (React)

React Context is een mechanisme om data direct beschikbaar te stellen aan een diepe boom van componenten zonder deze handmatig door te geven via tussenliggende lagen (prop drilling). Het lost een specifiek bereikprobleem op voor globale omgevingswaarden zoals een kleurenthema of de ingelogde gebruiker. Een veilige Context-implementatie in de cursus bestaat uit drie delen: een strikt getypeerd contract, een Provider-component en een custom hook met runtime-guard.

### Over de vakken heen
Context functioneert conceptueel zoals **Dependency Injection** of een **Service Locator** in **C# / ASP.NET Core**, waarbij services diep in de applicatielagen worden geïnjecteerd zonder dat tussenliggende methodes deze parameters hoeven mee te voeren.

### Codevoorbeeld
```typescript
// Context met runtime guard in custom hook
const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme moet binnen een ThemeProvider gebruikt worden');
  }
  return context;
};
```
