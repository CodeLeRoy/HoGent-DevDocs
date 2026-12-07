---
type: begrip
slug: "axios"
titel: "Axios"
beginletter: "A"
vak: "WEB3"
semester: "SEM3"
gerelateerde_vakken: ["WEB2", "PRG1"]
tags: ["react", "data-fetching", "http", "api"]
---

# Axios

Axios is een externe Promise-gebaseerde HTTP-client voor JavaScript en TypeScript waarmee webapplicaties requests versturen naar een API. Het vereenvoudigt netwerkverkeer door JSON-data automatisch te parsen in `response.data`, centrale configuratie via instanties toe te laten en fouten uniform af te handelen. In React Web 3 wordt Axios uitsluitend gebruikt voor het feitelijke transport en gecombineerd met TanStack Query voor server-statebeheer.

### Over de vakken heen
In **Web 2** werkte je rechtstreeks met de browser-native `fetch`-API, waarbij handmatig `.json()` aangeroepen moest worden. In **C#** vervult `HttpClient` dezelfde taak bij het consumeren van externe REST-services.

### Codevoorbeeld
```typescript
import axios from 'axios';

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
});

export const getMovies = async () => {
  const response = await apiClient.get<Movie[]>('/api/movies');
  return response.data;
};
```
