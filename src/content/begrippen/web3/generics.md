---
type: begrip
slug: "generics"
titel: "Generics (TypeScript)"
beginletter: "G"
vak: "WEB3"
semester: "SEM3"
gerelateerde_vakken: ["C#", "Programmeren Gevorderd"]
tags: ["typescript", "type-safety", "herbruikbaarheid"]
---

# Generics (TypeScript)

Generics stellen ontwikkelaars in staat om functies, interfaces en type-definities te schrijven die werken met variabele types zonder dat de concrete type-informatie verloren gaat. Door middel van een typeparameter (vaak aangeduid als `<T>`) bepaalt de aanroeper van de functie of de interface met welk specifiek datatype gewerkt wordt. Dit voorkomt het gebruik van onveilige types zoals `any` en zorgt voor volledige IntelliSense en compile-time veiligheid.

### Over de vakken heen
Dit concept is identiek aan **Generics in C#** (bijvoorbeeld `List<T>`, `Task<T>` of generieke repository interfaces `IRepository<T>`). De syntaxis met de diamant-operatoren (`<T>`) en het doel van herbruikbare typeveiligheid zijn in beide talen gelijk.

### Codevoorbeeld
```typescript
// Generieke interface voor API-responses
export interface ApiResponse<T> {
  data: T;
  message: string;
}

// Generieke functie
function firstElement<T>(elements: T[]): T | undefined {
  return elements;
}

const movie = firstElement<Movie>(moviesList); // movie is van type Movie | undefined
```
