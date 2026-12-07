---
type: begrip
slug: "bruno"
titel: "Bruno"
beginletter: "B"
vak: "WEB3"
semester: "SEM3"
gerelateerde_vakken: ["Web Services", "Git"]
tags: ["tooling", "api-testing", "backend", "git-friendly"]
---

# Bruno

Bruno is een opensource, offline API-client waarmee ontwikkelaars HTTP-requests naar een backend versturen en testen zonder afhankelijk te zijn van een browserfront-end. In tegenstelling tot alternatieven zoals Postman bewaart Bruno collecties en omgevingsvariabelen als gewone bestanden in de Git-repository. Hierdoor kunnen testscenario's, headers en authenticatiecookies direct met de broncode worden meegeversioneerd.

### Over de vakken heen
In andere vakken wordt vaak Postman of Swagger/OpenAPI gebruikt om API-eindpunten te testen. Omdat Bruno bestanden direct op de harde schijf opslaat, sluit het naadloos aan op de principes van versiebeheer met **Git**.

### Codevoorbeeld
```text
// Voorbeeld van een Bruno request-bestand (.bru)
meta {
  name: Haal Evenementen Op
  type: http
  seq: 1
}

get {
  url: {{baseUrl}}/events?page=1
  body: none
  auth: none
}
```
