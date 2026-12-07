---
type: begrip
slug: "outlet"
titel: "Outlet (React Router)"
beginletter: "O"
vak: "WEB3"
semester: "SEM3"
gerelateerde_vakken: ["Web 1", "C# (ASP.NET MVC)"]
tags: ["react-router", "routing", "layout", "composability"]
---

# Outlet (React Router)

Een `Outlet` is een component uit React Router dat fungeert als placeholder binnen een hoofdlayout om geneste kind-routes te renderen. Hierdoor kunnen overkoepelende UI-elementen zoals een navigatiebalk, paginakop of voettekst persistent op het scherm blijven staan terwijl uitsluitend het binnengedeelte van de pagina wisselt op basis van het URL-pad.

### Over de vakken heen
In **ASP.NET Core MVC (C#)** is dit het equivalent van `@RenderBody()` in een `_Layout.cshtml`-bestand. In klassieke webtoepassingen vervangt dit het kopiëren van vaste navigatiebalken naar losse HTML-pagina's.

### Codevoorbeeld
```typescript
import { Outlet, NavLink } from 'react-router';

export const MainLayout = () => {
  return (
    <div className="min-h-screen">
      <nav className="p-4 bg-gray-800 text-white flex gap-4">
        <NavLink to="/movies">Films</NavLink>
        <NavLink to="/profile">Profiel</NavLink>
      </nav>
      <main className="container mx-auto p-4">
        <Outlet /> {/* Hier verschijnen MoviesPage of ProfilePage */}
      </main>
    </div>
  );
};
```
