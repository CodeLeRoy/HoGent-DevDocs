---
type: begrip
slug: "viewport-meta-tag"
titel: "Viewport Meta Tag"
beginletter: "V"
vak: "WEB1"
semester: "SEM1"
gerelateerde_vakken: ["Web 2", "Mobile Development"]
tags: ["html", "responsive-design", "mobile"]
---

# Viewport Meta Tag

*De Viewport meta-tag is een configuratie-element in de `<head>` van een HTML-document dat mobiele browsers instrueert hoe de pagina moet schalen. Zonder deze tag bootsen mobiele browsers een breed desktopscherm na en verkleinen ze de pagina, waardoor media queries voor mobiel genegeerd worden. Door `width=device-width, initial-scale=1` in te stellen, sluit de virtuele viewport exact aan op de fysieke schermbreedte van het apparaat.*

### Over de vakken heen
In mobiele hybrid app frameworks (zoals Capacitor of Cordova) is deze viewport-definitie de eerste vereiste om de webview correct binnen het native containerscherm van iOS of Android te renderen.

### Codevoorbeeld
```html
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Mijn Responsive Pagina</title>
</head>
```
