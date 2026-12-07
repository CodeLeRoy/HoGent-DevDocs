---
type: error
slug: "web1-form-missing-name-attribute"
foutcode: "Form submitted but input data missing in server request"
titel: "Invoer ontbreekt in backend-request door ontbrekend name-attribuut"
vak: "WEB1"
semester: "SEM1"
gerelateerde_begrippen: ["input", "semantic-html"]
tags: ["html", "forms", "backend", "http"]
---

# Form submitted but input data missing in server request

### Waarom gebeurt dit?
Het `id`-attribuut van een veld dient uitsluitend voor CSS-styling, JavaScript-DOM-koppelingen en `<label for="...">`-toegankelijkheid. Om gegevens daadwerkelijk te verzenden naar de server via een GET- of POST-verzoek, vereist de browser een `name`-attribuut. Zonder `name` wordt het invoerveld genegeerd bij verzending.

### Hoe los je het meteen op?
Zorg dat elk formulierelement dat data moet verzenden voorzien is van een uniek en semantisch `name`-attribuut.

```html
<!-- ❌ FOUT: 'id' koppelt wel het label, maar data bereikt de backend nooit -->
<form action="/verstuur" method="post">
  <label for="user-email">E-mailadres:</label>
  <input type="email" id="user-email">
  <input type="submit" value="Verzenden">
</form>

<!-- ✅ GOED: 'name' levert de data-key voor de server -->
<form action="/verstuur" method="post">
  <label for="user-email">E-mailadres:</label>
  <input type="email" id="user-email" name="email">
  <input type="submit" value="Verzenden">
</form>
```
