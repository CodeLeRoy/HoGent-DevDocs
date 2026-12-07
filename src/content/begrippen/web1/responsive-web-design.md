---
type: begrip
slug: "responsive-web-design"
titel: "Responsive Web Design"
beginletter: "R"
vak: "WEB1"
semester: "SEM1"
gerelateerde_vakken: ["Web 2", "UI/UX Design"]
tags: ["css", "responsive-design", "mobile-first"]
---

# Responsive Web Design

*Responsive Web Design is de benadering waarbij één enkele HTML-codebasis dynamisch wordt aangepast aan het schermformaat en het type apparaat van de gebruiker. Dit wordt gerealiseerd door een combinatie van flexibele grids (percentages in plaats van vaste pixels), media queries en schaalbare afbeeldingen. Het doel is een optimale gebruikerservaring op zowel smartphones als grote desktopschermen.*

### Over de vakken heen
In moderne softwareontwikkeling voorkomt een responsive architectuur dat er afzonderlijke applicaties of websites voor mobiel en desktop gebouwd en onderhouden moeten worden, wat code-duplicatie in backend- en frontend-repositories sterk reduceert.

### Codevoorbeeld
```html
<!-- Vereiste meta-tag in de <head> -->
<meta name="viewport" content="width=device-width, initial-scale=1">
```
```css
.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
}
```
