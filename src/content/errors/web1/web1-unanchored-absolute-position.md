---
type: error
slug: "web1-unanchored-absolute-position"
foutcode: "Element positioned relative to viewport instead of container"
titel: "Absoluut gepositioneerd element ontsnapt uit de container"
vak: "WEB1"
semester: "SEM1"
gerelateerde_begrippen: ["absolute-positioning", "position"]
tags: ["css", "positioning", "layout"]
---

# Element positioned relative to viewport instead of container

### Waarom gebeurt dit?
Een element met `position: absolute` zoekt omhoog in de HTML-structuur naar de dichtstbijzijnde voorouder met een andere `position` dan de standaardwaarde `static`. Als geen enkele voorouder expliciet gepositioneerd is (bijvoorbeeld met `position: relative`), positioneert het element zich ten opzichte van het volledige venster (`<html>`), waardoor het buiten de beoogde layout-box valt.

### Hoe los je het meteen op?
Zet `position: relative` op het ouder-element dat als ankerpunt moet dienen.

```html
<!-- ❌ FOUT: .card heeft geen positionering; .badge zweeft in de hoek van het browservenster -->
<style>
  .card { width: 300px; margin: 20px auto; }
  .badge { position: absolute; top: 0; right: 0; }
</style>
<div class="card">
  <span class="badge">Nieuw</span>
  <h3>Producttitel</h3>
</div>

<!-- ✅ GOED: .card is position: relative en fungeert als referentiekader -->
<style>
  .card { position: relative; width: 300px; margin: 20px auto; }
  .badge { position: absolute; top: 0; right: 0; }
</style>
<div class="card">
  <span class="badge">Nieuw</span>
  <h3>Producttitel</h3>
</div>
```
