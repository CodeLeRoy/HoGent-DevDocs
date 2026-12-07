---
type: begrip
slug: "tailwind-css"
titel: "Tailwind CSS"
beginletter: "T"
vak: "WEB3"
semester: "SEM3"
gerelateerde_vakken: ["Web 1", "UI/UX"]
tags: ["styling", "css", "utility-first", "frontend"]
---

# Tailwind CSS

Tailwind CSS is een utility-first CSS-framework waarmee webinterfaces worden gestyled door voorgedefinieerde, atomaire CSS-klassen direct in de JSX-markup te combineren. In plaats van custom CSS-bestanden te schrijven, stel je vormgeving, spatiëring, flexbox/grid-layouts en responsive gedrag samen via utility classes. Tijdens de compilatie genereert Tailwind een minimale CSS-bundel door uitsluitend de daadwerkelijk gebruikte klassen op te nemen.

### Over de vakken heen
In **Web 1** schreef je handmatig losse CSS-regels in aparte stylesheets met selectors. Tailwind vervangt dit door utility-klassen die sneller werken, geen conflicterende globale CSS veroorzaken en het ontwerp consistent houden binnen een design token systeem.

### Codevoorbeeld
```typescript
export const Card = ({ children }: { children: React.ReactNode }) => {
  return (
    // Utility classes voor padding, schaduw, afgeronde hoeken en responsive layout
    <div className="p-6 max-w-sm mx-auto bg-white rounded-xl shadow-md flex items-center space-x-4">
      {children}
    </div>
  );
};
```
