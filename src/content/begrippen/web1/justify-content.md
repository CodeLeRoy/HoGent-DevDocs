---
type: begrip
slug: "justify-content"
titel: "Justify-Content"
beginletter: "J"
vak: "WEB1"
semester: "SEM1"
gerelateerde_vakken: ["Web 2"]
tags: ["css", "flexbox", "alignment"]
---

# Justify-Content

*`justify-content` is een Flexbox-eigenschap die definieert hoe de browser de beschikbare vrije ruimte verdeelt tussen en rondom flex-items langs de hoofdas. Hiermee kunnen items aan het begin, in het midden, aan het einde of gelijkmatig verdeeld over de container worden geplaatst. Het werkt zowel bij een horizontale rij (`row`) als een verticale kolom (`column`).*

### Over de vakken heen
Dit concept van as-uitlijning komt terug in vrijwel elk modern UI-framework, waarbij alignments (zoals `HorizontalAlignment` of `Arrangement` in XAML en mobile SDK's) bepalen hoe componenten hun overtollige ruimte invullen.

### Codevoorbeeld
```css
.menu {
  display: flex;
  flex-direction: row;
  justify-content: space-around;
}
```
