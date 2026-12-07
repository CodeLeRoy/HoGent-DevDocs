---
type: error
slug: "web3-tailwind-dynamic-interpolation"
foutcode: "Tailwind CSS classes not applied: dynamic string interpolation purge"
titel: "Dynamisch samengestelde Tailwind-klassennamen via template literals"
vak: "WEB3"
semester: "SEM3"
gerelateerde_begrippen: ["tailwind-css", "cva"]
tags: ["styling", "tailwind", "css", "vite"]
---

# Tailwind CSS classes not applied: dynamic string interpolation purge

### Waarom gebeurt dit?
De Tailwind compiler scant jouw bronbestanden statisch op zoek naar letterlijke, volledige klassenamen om een minimale CSS-bundel te compileren. Wanneer je klassenamen dynamisch aan elkaar plakt met variabelen (zoals ``className={`bg-${color}-600`}``), herkent de scanner de volledige string niet en wordt de bijbehorende CSS-regel weggelaten uit de uiteindelijke stylesheet. In de browser verschijnt het element vervolgens compleet ongekleurd.

### Hoe los je het meteen op?
Gebruik altijd een statische record mapping met volledige strings of beheer varianten via Class Variance Authority (CVA).

```typescript
// ❌ FOUT: Tailwind kan onvolledige klassenamen niet detecteren
export const Badge = ({ color }: { color: 'blue' | 'green' }) => {
  return <span className={`bg-${color}-500 text-white`}>Status</span>;
};

// ✅ GOED: expliciete mapping met volledige, herkenbare class strings
const colorMap = {
  blue: 'bg-blue-500 text-white',
  green: 'bg-green-500 text-white',
} as const;

export const Badge = ({ color }: { color: keyof typeof colorMap }) => {
  return <span className={colorMap[color]}>Status</span>;
};
```
