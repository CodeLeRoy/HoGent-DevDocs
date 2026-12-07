---
type: begrip
slug: "cva"
titel: "Class Variance Authority (CVA)"
beginletter: "C"
vak: "WEB3"
semester: "SEM3"
gerelateerde_vakken: ["Web 1", "UI/UX Design"]
tags: ["react", "styling", "tailwind", "design-system"]
---

# Class Variance Authority (CVA)

Class Variance Authority (CVA) is een TypeScript-bibliotheek waarmee je getypeerde CSS-componentvarianten declaratief opbouwt op basis van Tailwind CSS. Het definieert een centrale configuratie met standaardklassen en keuzes voor intenties (zoals primary, danger) en groottes (zoals small, medium). Met `VariantProps` leidt TypeScript hier automatisch de geldige component-props uit af, waardoor foutieve combinaties tijdens het compileren worden voorkomen.

### Over de vakken heen
In klassieke webontwikkeling (**Web 1**) schreef je losse BEM-klassen (`btn--primary`, `btn--large`). In frontend architecturen vervangt CVA het handmatig aan elkaar plakken van CSS-strings door een type-veilige mapping die vergelijkbaar is met component variant styling in frameworks zoals Flutter of WPF.

### Codevoorbeeld
```typescript
import { cva, type VariantProps } from 'class-variance-authority';

export const buttonStyles = cva(
  'rounded-lg font-medium transition-colors',
  {
    variants: {
      intent: {
        primary: 'bg-indigo-600 text-white hover:bg-indigo-700',
        danger: 'bg-red-600 text-white hover:bg-red-700',
      },
      size: {
        small: 'text-sm py-1 px-2',
        medium: 'text-base py-2 px-4',
      },
    },
    defaultVariants: { intent: 'primary', size: 'medium' },
  }
);

export type ButtonProps = VariantProps<typeof buttonStyles>;
```
