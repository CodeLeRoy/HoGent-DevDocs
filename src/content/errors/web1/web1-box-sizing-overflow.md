---
type: error
slug: "web1-box-sizing-overflow"
foutcode: "Grid wrapping due to unexpected width calculation (content-box)"
titel: "Grid breekt door optellen van padding en border bij breedte"
vak: "WEB1"
semester: "SEM1"
gerelateerde_begrippen: ["box-model", "responsive-web-design"]
tags: ["css", "box-model", "box-sizing", "exam-pitfall"]
---

# Grid wrapping due to unexpected width calculation (content-box)

### Waarom gebeurt dit?
Onder het standaard Box Model (`box-sizing: content-box`) bepalen de eigenschappen `width` en `height` uitsluitend de afmetingen van de inhoud. Extra `padding` en `border` worden bovenop deze breedte opgeteld. Twee kolommen van elk `width: 50%` met extra padding overschrijden hierdoor samen de 100%, waardoor de tweede kolom onder de eerste schuift.

### Hoe los je het meteen op?
Gebruik universeel `box-sizing: border-box`, zodat padding en borders binnen de opgegeven `width` vallen.

```css
/* ❌ FOUT: Twee 50% boxen passen niet naast elkaar door extra 10px padding */
.col {
  box-sizing: content-box;
  width: 50%;
  padding: 10px;
  float: left;
}

/* ✅ GOED: Padding telt mee binnen de 50% */
* {
  box-sizing: border-box;
}

.col {
  width: 50%;
  padding: 10px;
  float: left;
}
```
