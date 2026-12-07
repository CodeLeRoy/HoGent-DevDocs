---
type: begrip
slug: "stale-time"
titel: "staleTime"
beginletter: "S"
vak: "WEB3"
semester: "SEM3"
gerelateerde_vakken: ["Databanken", "Netwerken"]
tags: ["tanstack-query", "caching", "react", "performance"]
---

# staleTime

`staleTime` is een configuratie-optie in TanStack Query die bepaalt hoe lang opgehaalde data in milliseconden als 'vers' (fresh) wordt beschouwd. Zolang data fresh is, haalt TanStack Query bij nieuwe component-mounts of vensterfocus de gegevens direct uit de cache zonder een netwerkrequest te sturen. Pas wanneer de `staleTime` is verstreken, wordt data gemarkeerd als 'stale' en op de achtergrond gesynchroniseerd via een refetch.

### Over de vakken heen
In netwerkprotocollen en HTTP-architecturen is `staleTime` het front-end equivalent van de `Cache-Control: max-age` header. Het voorkomt overmatig dataverbruik en serverbelasting bij applicaties die vaak tussen schermen navigeren.

### Codevoorbeeld
```typescript
const { data, isPending } = useQuery({
  queryKey: ['movies'],
  queryFn: getMovies,
  staleTime: 60 * 1000,      // Data blijft 1 minuut vers
  gcTime: 5 * 60 * 1000,     // Ongebruikte cache wordt na 5 minuten opgeruimd
});
```
