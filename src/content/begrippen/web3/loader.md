---
type: begrip
slug: "loader"
titel: "Loader (React Router)"
beginletter: "L"
vak: "WEB3"
semester: "SEM3"
gerelateerde_vakken: ["Web 2", "C# ASP.NET"]
tags: ["react-router", "routing", "data-fetching"]
---

# Loader (React Router)

Een `loader` is een asynchrone functie gekoppeld aan een route in React Router (Data Mode) die data ophaalt vóórdat de bijbehorende route-component wordt gerenderd. Hierdoor voorkom je de traditionele *fetch-on-render*-watervallen waarbij een component eerst laadt en pas daarna een netwerkverzoek start. De geladen gegevens worden binnen de pagina uitgelezen via de hook `useLoaderData`.

### Over de vakken heen
Dit patroon weerspiegelt de werking van server-side MVC-frameworks zoals **ASP.NET Core (C#)**, waar een controller-action eerst de benodigde data opzoekt in de database en pas daarna het volledige view-model aan de view overhandigt.

### Codevoorbeeld
```typescript
import { useLoaderData, type LoaderFunctionArgs } from 'react-router';

export const movieLoader = async ({ params }: LoaderFunctionArgs) => {
  const response = await fetch(`/api/movies/${params.movieId}`);
  if (!response.ok) {
    throw new Response('Film niet gevonden', { status: 404 });
  }
  return response.json();
};

export const MovieDetailsPage = () => {
  const movie = useLoaderData() as Movie;
  return <h1>{movie.title}</h1>;
};
```
