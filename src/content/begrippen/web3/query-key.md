---
type: begrip
slug: "query-key"
titel: "QueryKey (TanStack Query)"
beginletter: "Q"
vak: "WEB3"
semester: "SEM3"
gerelateerde_vakken: ["Databanken", "Algoritmen"]
tags: ["tanstack-query", "react", "caching", "server-state"]
---

# QueryKey (TanStack Query)

Een `queryKey` is een unieke array van waarden die fungeert als de identificatiesleutel voor gecachete server-data binnen TanStack Query. TanStack Query serialiseert deze array intern om te bepalen of een aanvraag al in het geheugen aanwezig is en wanneer data vernieuwd moet worden. Elke variabele waarvan de netwerkaanvraag afhankelijk is (zoals paginanummering, filters of id's) moet verplicht in de queryKey worden opgenomen.

### Over de vakken heen
Dit patroon functioneert identiek aan een samengestelde sleutel (composite key) in een relationele databank of een sleutel in een distributed in-memory cache zoals Redis.

### Codevoorbeeld
```typescript
// Query options factory voor consistente query keys
export const movieQueries = {
  all: () => ['movies'] as const,
  list: (filter: string, page: number) => 
    [...movieQueries.all(), 'list', { filter, page }] as const,
  detail: (id: number) => 
    [...movieQueries.all(), 'detail', id] as const,
};

// Gebruik in een component
const { data } = useQuery({
  queryKey: movieQueries.list(searchGenre, currentPage),
  queryFn: () => fetchMovies(searchGenre, currentPage),
});
```
