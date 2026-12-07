---
type: begrip
slug: "use-query"
titel: "useQuery"
beginletter: "U"
vak: "WEB3"
semester: "SEM3"
gerelateerde_vakken: ["Web Services", "C#"]
tags: ["tanstack-query", "react", "data-fetching", "hooks"]
---

# useQuery

`useQuery` is de primaire hook van TanStack Query om asynchrone server-data declaratief op te halen, te cachen en te synchroniseren in React. De hook verwacht minstens een `queryKey` voor cache-identificatie en een `queryFn` die de data ophaalt via een Promise (zoals een Axios-aanroep). `useQuery` beheert automatisch loading-, error- en success-toestanden (`isPending`, `isError`, `data`) waardoor repetitieve boilerplate-code vervalt.

### Over de vakken heen
In traditionele React-toepassingen schreef men handmatig combinaties van `useState` en `useEffect` voor data-fetching. In moderne C# .NET architecturen vervult TanStack Query een rol die vergelijkbaar is met caching proxies of reactive extensions (Rx.NET).

### Codevoorbeeld
```typescript
import { useQuery } from '@tanstack/react-query';
import { getMovies } from '../api/movies';

export const MoviesList = () => {
  const { data: movies, isPending, isError, error } = useQuery({
    queryKey: ['movies'],
    queryFn: getMovies,
  });

  if (isPending) return <p>Films laden...</p>;
  if (isError) return <p>Fout: {error.message}</p>;

  return (
    <ul>
      {movies.map(movie => <li key={movie.id}>{movie.title}</li>)}
    </ul>
  );
};
```
