---
type: error
slug: "web1-textarea-self-closing"
foutcode: "HTML parsing broken by self-closing textarea tag"
titel: "Onjuist zelfsluitende textarea verwijdert onderliggende elementen"
vak: "WEB1"
semester: "SEM1"
gerelateerde_begrippen: ["empty-elements", "input"]
tags: ["html", "forms", "syntax", "tags"]
---

# HTML parsing broken by self-closing textarea tag

### Waarom gebeurt dit?
In tegenstelling tot het element `<input>` is `<textarea>` géén void-element (empty element). Als een ontwikkelaar `<textarea />` schrijft als zelfsluitende tag, negeert de browser de schuine streep en beschouwt alle opeenvolgende HTML-code als de initiële tekstwaarde binnen het tekstvak.

### Hoe los je het meteen op?
Sluit een `<textarea>` altijd expliciet af met een sluit-tag: `</textarea>`.

```html
<!-- ❌ FOUT: Zelfsluitend; de verzendknop verdwijnt in het tekstvak -->
<form>
  <textarea name="opmerking" />
  <button type="submit">Verzenden</button>
</form>

<!-- ✅ GOED: Expliciete sluittag -->
<form>
  <textarea name="opmerking"></textarea>
  <button type="submit">Verzenden</button>
</form>
```
