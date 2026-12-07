---
type: begrip
slug: "rest"
titel: "REST (Representational State Transfer)"
beginletter: "R"
vak: "PRG2"
semester: "SEM3"
gerelateerde_vakken: ["HTML/JS/TS"]
tags: ["architectuur", "standaarden", "web-api"]
---

# REST (Representational State Transfer)

*Een architectuurstijl voor gedistribueerde webservices die gebruikmaakt van het HTTP-protocol, unieke URI's voor resources en gestandaardiseerde methodes (GET, POST, etc.). Communicatie verloopt stateless en doorgaans via JSON-representaties.*

### Over de vakken heen
Vormt de brug tussen de serverbackend (**C#**) en de clientfrontend (**HTML/JS SPA**): in plaats van complete HTML-pagina's door te sturen, wisselen applicaties gestructureerde JSON-data uit over REST-principes.

### Codevoorbeeld
```text
# Voorbeeld van een RESTful request/response cyclus
GET /api/products/10 HTTP/1.1
Accept: application/json

HTTP/1.1 200 OK
Content-Type: application/json

{ "id": 10, "name": "Koffiezetapparaat", "price": 49.99 }
```
