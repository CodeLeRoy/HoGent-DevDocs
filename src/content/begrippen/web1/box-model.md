---
type: begrip
slug: "box-model"
titel: "Box Model"
beginletter: "B"
vak: "WEB1"
semester: "SEM1"
gerelateerde_vakken: ["Web 2", "UI Design"]
tags: ["css", "box-model", "layout"]
---

# Box Model

*Het CSS Box Model is het fundamentele raamwerk waarin elk HTML-element wordt voorgesteld als een rechthoekige doos. Deze doos bestaat van binnen naar buiten uit de daadwerkelijke inhoud (content), witruimte aan de binnenkant (padding), een optionele rand (border) en witruimte aan de buitenkant (margin). Begrip van het Box Model is noodzakelijk om afmetingen en afstanden op een webpagina correct te berekenen.*

### Over de vakken heen
De componenten van het Box Model (met name padding en margin) keren terug in zowat elke UI-toolkit (zoals WPF/MAUI in C# of moderne CSS-in-JS libraries), waar dezelfde scheiding tussen binnenruimte en buitenruimte wordt gehanteerd.

### Codevoorbeeld
```css
.box {
  width: 200px;
  padding: 20px;
  border: 1px solid #000;
  margin: 15px auto;
  box-sizing: border-box;
}
```
