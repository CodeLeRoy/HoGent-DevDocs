---
type: begrip
slug: "props"
titel: "Props (React)"
beginletter: "P"
vak: "WEB3"
semester: "SEM3"
gerelateerde_vakken: ["C#", "Object-Oriented Programming"]
tags: ["react", "componenten", "dataflow", "typescript"]
---

# Props (React)

Props (kort voor properties) vormen het invoermechanisme waarmee React-componenten data en acties ontvangen van hun bovenliggende parent-component. Props volgen een strikte eenrichtingsgegevensstroom (top-down): een parent geeft data omlaag naar een kind, en een kind kan de parent alleen beïnvloeden door callback-functies aan te roepen die via props zijn meegegeven. Props zijn read-only en mogen nooit door het ontvangende kind worden aangepast.

### Over de vakken heen
Props zijn direct te vergelijken met parameters van een methode of constructor-argumenten in **C# / Java**. Net zoals een methode zijn parameters niet mag muteren maar een waarde berekent, berekent een functioneel React-component zijn JSX op basis van de meegegeven props.

### Codevoorbeeld
```typescript
interface MovieCardProps {
  title: string;
  duration: number;
  onSelect: (title: string) => void;
}

export const MovieCard = ({ title, duration, onSelect }: MovieCardProps) => {
  return (
    <div onClick={() => onSelect(title)} className="border p-4 rounded">
      <h3>{title}</h3>
      <p>{duration} minuten</p>
    </div>
  );
};
```
