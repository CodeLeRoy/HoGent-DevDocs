---
type: begrip
slug: "http-methodes"
titel: "HTTP Methodes (Verbs)"
beginletter: "H"
vak: "PRG2"
semester: "SEM3"
gerelateerde_vakken: ["HTML/JS/TS", "SQL"]
tags: ["rest", "http", "standaarden"]
---

# HTTP Methodes (Verbs)

*Gestandaardiseerde acties in het HTTP-protocol (zoals GET, POST, PUT, DELETE en PATCH) die aangeven wat er met een resource moet gebeuren. Ze vormen de basis voor uniforme interfaces in RESTful APIs.*

### Over de vakken heen
Deze methodes mappen direct naar de CRUD-operaties in **SQL**: `GET` komt overeen met `SELECT`, `POST` met `INSERT`, `PUT`/`PATCH` met `UPDATE` en `DELETE` met `DELETE`.

### Codevoorbeeld
```text
GET /api/customers HTTP/1.1
Host: localhost:7010

POST /api/customers HTTP/1.1
Content-Type: application/json

{ "name": "Jefke" }
```
