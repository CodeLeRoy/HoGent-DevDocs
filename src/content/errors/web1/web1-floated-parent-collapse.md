---
type: error
slug: "web1-floated-parent-collapse"
foutcode: "Parent height collapses to 0px / Content overflow on floats"
titel: "Instorten van de oudercontainer bij zwevende elementen (Floats)"
vak: "WEB1"
semester: "SEM1"
gerelateerde_begrippen: ["clear", "display", "box-model"]
tags: ["css", "floats", "layout", "overflow", "valkuil"]
---

# Parent height collapses to 0px / Content overflow on floats

### Waarom gebeurt dit?
Wanneer kind-elementen worden voorzien van `float: left` of `float: right`, worden ze uit de normale verticale documentstroom gehaald. Als een oudercontainer uitsluitend zwevende kinderen bevat, "ziet" de browser geen hoogte meer in de normale stroom. De hoogte van de container klapt in naar 0 pixels en de achtergrond of randen verdwijnen achter de floats.

### Hoe los je het meteen op?
Pas overflow-containment toe op het ouder-element (`overflow: hidden`), of voeg een clearfix toe aan het einde van de container om de stroom te herstellen.

```html
<!-- ❌ FOUT: Container klapt in elkaar; achtergrondkleur is onzichtbaar -->
<div class="card-container" style="background: #eef;">
  <div class="col" style="float: left; width: 50%;">Links</div>
  <div class="col" style="float: right; width: 50%;">Rechts</div>
</div>

<!-- ✅ GOED: Ouder bevat floats via overflow: hidden -->
<div class="card-container" style="background: #eef; overflow: hidden;">
  <div class="col" style="float: left; width: 50%;">Links</div>
  <div class="col" style="float: right; width: 50%;">Rechts</div>
</div>
```
