---
type: begrip
slug: "statelessness"
titel: "Statelessness"
beginletter: "S"
vak: "PRG2"
semester: "SEM3"
gerelateerde_vakken: ["HTML/JS/TS"]
tags: ["rest", "architectuur", "concepten"]
---

# Statelessness

*Het fundamentele REST-principe waarbij elk inkomend HTTP-verzoek van een client alle noodzakelijke informatie moet bevatten om te worden begrepen en afgehandeld. De server bewaart tussen verzoeken door geen sessietoestand van de client.*

### Over de vakken heen
In traditionele sessiegebaseerde webapps hield de server sessies bij in het geheugen. In moderne **REST APIs** stuurt de client bij elk request autorisatie-tokens mee (zoals Bearer JWT-tokens) via de HTTP-headers.

### Codevoorbeeld
```text
# Elk request levert zijn eigen authenticatie en context mee
GET /api/secure-data HTTP/1.1
Host: api.hogent.be
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
```
