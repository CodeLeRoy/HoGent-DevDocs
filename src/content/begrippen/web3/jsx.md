---
type: begrip
slug: "jsx"
titel: "JSX"
beginletter: "J"
vak: "WEB3"
semester: "SEM3"
gerelateerde_vakken: ["Web 1", "Web 2", "C# (XAML)"]
tags: ["react", "ui", "syntax", "declaratief"]
---

# JSX

JSX (JavaScript XML) is een syntaxisuitbreiding voor JavaScript waarmee je HTML-achtige markup rechtstreeks binnen JavaScript- of TypeScript-bestanden schrijft. Tijdens het build-proces zet de compiler (zoals Vite/esbuild) deze markup om in reguliere JavaScript-functieaanroepen die de virtuele DOM construeren. Binnen JSX kunnen dynamische JavaScript-expressies eenvoudig worden ingevoegd tussen accolades `{}`.

### Over de vakken heen
Waar je in **Web 1 en 2** HTML en JavaScript strikt scheidde (met aparte `.html` en `.js` bestanden), brengt JSX markup en renderinglogica samen in één component. Dit is sterk vergelijkbaar met **XAML/Razor syntax** in C# .NET waar declaratieve UI en code hand in hand gaan.

### Codevoorbeeld
```typescript
interface AlertProps {
  title: string;
  type: 'info' | 'error';
}

export const Alert = ({ title, type }: AlertProps) => {
  return (
    <div className={`p-4 rounded ${type === 'error' ? 'bg-red-100' : 'bg-blue-100'}`}>
      <h4 className="font-bold">{title}</h4>
    </div>
  );
};
```
