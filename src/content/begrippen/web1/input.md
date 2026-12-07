---
type: begrip
slug: "input"
titel: "Input Element"
beginletter: "I"
vak: "WEB1"
semester: "SEM1"
gerelateerde_vakken: ["Web 2", "Full-Stack Development"]
tags: ["html", "forms", "user-input"]
---

# Input Element

*Het `<input>`-element is het primaire formulierelement waarmee gebruikers gegevens kunnen invoeren op een webpagina. Het uiterlijk en het datatype van het veld worden bepaald door het `type`-attribuut, zoals `text`, `radio`, `checkbox` of `submit`. Met het attribuut `name` wordt de invoer gekoppeld aan een sleutel die naar de server wordt verzonden.*

### Over de vakken heen
De veldnamen (`name`) van invoervelden corresponderen aan de backend-zijde rechtstreeks met de eigenschappen van DTO's (Data Transfer Objects) of modelklassen in talen zoals C# (.NET controllers) en veldnamen in SQL-databanken.

### Codevoorbeeld
```html
<form action="/verwerk" method="post">
  <label for="username">Gebruikersnaam:</label>
  <input type="text" id="username" name="full-name">
  <input type="submit" value="Verzenden">
</form>
```
