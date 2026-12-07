---
type: begrip
slug: "model-view-viewmodel"
titel: "Model-View-ViewModel (MVVM)"
beginletter: "M"
vak: "SO2"
semester: "SEM2"
gerelateerde_vakken: ["C#", "HTML/JS/TS"]
tags: ["MAUI", "MVVM", "Architectuur"]
---

# Model-View-ViewModel (MVVM)

Een UI-architectuurpatroon dat de software opdeelt in het Model (domeindata en business rules), de View (visuele weergave in XAML) en het ViewModel (toestand van de UI en logica gekoppeld via data binding en commands). Dit maakt de UI volledig onafhankelijk van bedrijfslogica en eenvoudig testbaar zonder grafische interface.

### Over de vakken heen
Vergelijkbaar met MVC (Model-View-Controller) bij webontwikkeling (**ASP.NET Core**) of MVVM in frontend JavaScript-frameworks zoals Knockout of Vue.

### Codevoorbeeld
```text
[ View (XAML) ] <--- Data Binding & Commands ---> [ ViewModel (C#) ] <---> [ Model (Domein) ]
```
