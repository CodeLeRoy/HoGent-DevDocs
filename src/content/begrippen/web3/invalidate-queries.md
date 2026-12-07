---
type: begrip
slug: "invalidate-queries"
titel: "invalidateQueries"
beginletter: "I"
vak: "WEB3"
semester: "SEM3"
gerelateerde_vakken: ["Databanken", "C#"]
tags: ["tanstack-query", "react", "caching", "server-state"]
---

# invalidateQueries

`invalidateQueries` is een methode van de TanStack `QueryClient` waarmee gecachete query-data gemarkeerd wordt als verouderd (stale) en, indien actief op het scherm, onmiddellijk op de achtergrond opnieuw wordt opgehaald. Het wordt standaard toegepast in de `onSuccess`-callback van een mutatie (`useMutation`). Hierdoor toont de frontend automatisch de actuele toestand na toevoegingen, wijzigingen of verwijderingen op de backend zonder dat pagina's herladen hoeven te worden.

### Over de vakken heen
Dit concept vervangt het handmatig bijhouden en synchroniseren van lokale caches. In desktop- of backendapplicaties (**C# WPF / Blazor**) is dit vergelijkbaar met het triggeren van een refresh-event of het herladen van een `ObservableCollection` na een geslaagde databanktransactie.

### Codevoorbeeld
```typescript
const queryClient = useQueryClient();

const createMovieMutation = useMutation({
  mutationFn: createMovie,
  onSuccess: () => {
    // Markeert alle queries die beginnen met ['movies'] als ongeldig
    queryClient.invalidateQueries({ queryKey: ['movies'] });
  },
});
```
