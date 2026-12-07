---
type: error
slug: "web1-radio-group-multiple-selection"
foutcode: "Radio buttons allow multiple simultaneous selections"
titel: "Meerdere keuzerondjes (radio buttons) kunnen tegelijk worden aangevinkt"
vak: "WEB1"
semester: "SEM1"
gerelateerde_begrippen: ["input"]
tags: ["html", "forms", "radio-buttons"]
---

# Radio buttons allow multiple simultaneous selections

### Waarom gebeurt dit?
Radio buttons horen een exclusieve keuze te bieden waarbij het selecteren van één optie alle andere opties binnen die groep deselecteert. De browser groepeert radio buttons uitsluitend op basis van de waarde van het `name`-attribuut. Hebben ze verschillende `name`-waarden (of geen `name`), dan beschouwt de browser ze als onafhankelijke knoppen en kan de gebruiker ze allemaal tegelijk aanzetten.

### Hoe los je het meteen op?
Geef alle opties binnen dezelfde keuzelijst exact dezelfde waarde voor het attribuut `name`, maar onderscheidende waarden voor `id` en `value`.

```html
<!-- ❌ FOUT: Verschillende names zorgen voor onafhankelijke knoppen -->
<fieldset>
  <legend>Type sessie</legend>
  <input type="radio" id="opt-1" name="opt1" value="main">
  <label for="opt-1">Hoofdpodium</label>
  <input type="radio" id="opt-2" name="opt2" value="workshop">
  <label for="opt-2">Workshop</label>
</fieldset>

<!-- ✅ GOED: Identieke name groepeert de knoppen exclusief -->
<fieldset>
  <legend>Type sessie</legend>
  <input type="radio" id="opt-1" name="session-type" value="main">
  <label for="opt-1">Hoofdpodium</label>
  <input type="radio" id="opt-2" name="session-type" value="workshop">
  <label for="opt-2">Workshop</label>
</fieldset>
```
